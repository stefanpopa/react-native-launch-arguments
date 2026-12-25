package com.adeptusartifex.reactnativelauncharguments

import android.app.ActivityManager
import android.content.Context
import android.content.Intent
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.BaseActivityEventListener
import com.facebook.react.bridge.LifecycleEventListener
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.annotations.ReactModule
import java.util.concurrent.atomic.AtomicBoolean

@ReactModule(name = ReactNativeLaunchArgumentsModule.NAME)
class ReactNativeLaunchArgumentsModule(reactContext: ReactApplicationContext) :
  NativeReactNativeLaunchArgumentsSpec(reactContext), LifecycleEventListener {

  // Set when JS has read the arguments before there was an activity to read them from
  private val launchArgumentsPending = AtomicBoolean(false)

  private val activityEventListener = object : BaseActivityEventListener() {
    override fun onNewIntent(intent: Intent) {
      emitUpdate(parseIntentExtras(intent), initial = false)
    }
  }

  init {
    reactContext.addLifecycleEventListener(this)
    reactContext.addActivityEventListener(activityEventListener)
  }

  override fun invalidate() {
    reactApplicationContext.removeLifecycleEventListener(this)
    reactApplicationContext.removeActivityEventListener(activityEventListener)
    super.invalidate()
  }

  override fun getName(): String = NAME

  override fun getTypedExportedConstants(): Map<String, Map<String, Any?>> {
    if (hasActivityInTask()) {
      waitForActivity()
    }

    // Set before looking for the activity, so that one resuming meanwhile is not missed
    launchArgumentsPending.set(true)
    val activity = reactApplicationContext.currentActivity
      ?: return hashMapOf("VALUE" to emptyMap())
    launchArgumentsPending.set(false)

    return hashMapOf("VALUE" to parseIntentExtras(activity.intent))
  }

  override fun onHostResume() {
    val activity = reactApplicationContext.currentActivity ?: return
    if (launchArgumentsPending.compareAndSet(true, false)) {
      emitUpdate(parseIntentExtras(activity.intent), initial = true)
    }
  }

  override fun onHostPause() = Unit

  override fun onHostDestroy() = Unit

  private fun emitUpdate(args: Map<String, Any?>, initial: Boolean) {
    if (args.isEmpty()) return
    reactApplicationContext.emitDeviceEvent(
      UPDATE_EVENT,
      Arguments.makeNativeMap(mapOf<String, Any?>("args" to args, "initial" to initial))
    )
  }

  /**
   * JS can start before the activity is attached to the React context, so wait for it. Skipped when
   * the app runs in the background without any activity, because then none would show up.
   */
  private fun waitForActivity() {
    var tries = 0
    while (tries < ACTIVITY_WAIT_TRIES && !isActivityReady()) {
      sleep(ACTIVITY_WAIT_INTERVAL)
      tries++
    }
  }

  private fun hasActivityInTask(): Boolean {
    val activityManager =
      reactApplicationContext.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager
    return activityManager.appTasks.any { task ->
      try {
        (task.taskInfo?.numActivities ?: 0) > 0
      } catch (exception: IllegalArgumentException) {
        false // The task was removed in the meantime
      }
    }
  }

  private fun parseIntentExtras(intent: Intent?): Map<String, Any?> {
    if (intent == null) return emptyMap()

    // Combine Detox and ADB extras; ADB extras override Detox on key collisions
    return parseDetoxExtras(intent) + parseADBArgsExtras(intent)
  }

  private fun parseDetoxExtras(intent: Intent): Map<String, Any?> {
    return intent.getBundleExtra(DETOX_LAUNCH_ARGS_KEY)?.let { bundle ->
      bundle.keySet()
        .associateWith { key ->
          bundle.getString(key) as Any?
        }
    } ?: emptyMap()
  }

  private fun parseADBArgsExtras(intent: Intent): Map<String, Any?> {
    val extras = intent.extras ?: return emptyMap()
    return extras.keySet()
      .filterNot { it == DETOX_LAUNCH_ARGS_KEY || it == NFC_MESSAGES_EXTRA }
      .associateWith { key ->
        @Suppress("DEPRECATION")
        toJSValue(extras.get(key))
      }
  }

  /** Values of unsupported types become null. */
  private fun toJSValue(value: Any?): Any? = when (value) {
    is Boolean, is Int, is Double, is String -> value
    is Long -> if (value in -MAX_SAFE_INTEGER..MAX_SAFE_INTEGER) value.toDouble() else value.toString()
    // Through a string, so that 0.1f becomes 0.1 and not 0.10000000149011612
    is Float -> value.toString().toDouble()
    is Short, is Byte -> (value as Number).toInt()
    is CharSequence -> value.toString()
    is BooleanArray -> value.toList()
    is IntArray -> value.toList()
    is LongArray -> value.map(::toJSValue)
    is FloatArray -> value.map(::toJSValue)
    is DoubleArray -> value.toList()
    is Array<*> -> value.map(::toJSValue)
    is List<*> -> value.map(::toJSValue)
    else -> null
  }

  private fun isActivityReady(): Boolean = reactApplicationContext.hasCurrentActivity()

  private fun sleep(millis: Long) {
    try {
      Thread.sleep(millis)
    } catch (exception: InterruptedException) {
      Thread.currentThread().interrupt()
    }
  }

  companion object {
    const val NAME = "ReactNativeLaunchArguments"
    const val UPDATE_EVENT = "ReactNativeLaunchArgumentsUpdate"
    const val ACTIVITY_WAIT_INTERVAL = 50L
    const val ACTIVITY_WAIT_TRIES = 100
    const val MAX_SAFE_INTEGER = 9007199254740991L
    const val DETOX_LAUNCH_ARGS_KEY = "launchArgs"
    const val NFC_MESSAGES_EXTRA = "android.nfc.extra.NDEF_MESSAGES"
  }
}
