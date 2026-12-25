#import "ReactNativeLaunchArguments.h"

@implementation ReactNativeLaunchArguments
RCT_EXPORT_MODULE()

- (nonnull facebook::react::ModuleConstants<JS::NativeReactNativeLaunchArguments::Constants::Builder>)getConstants {
  // The arguments are parsed in JS (see src/parseArgv.ts).
  NSArray<NSString *> *arguments = NSProcessInfo.processInfo.arguments;
  if (arguments.count > 0) {
    // The first one is the path of the executable.
    arguments = [arguments subarrayWithRange:NSMakeRange(1, arguments.count - 1)];
  }

  return facebook::react::typedConstants<JS::NativeReactNativeLaunchArguments::Constants::Builder>(
    JS::NativeReactNativeLaunchArguments::Constants::Builder::Input{arguments}
  );
}

- (nonnull facebook::react::ModuleConstants<JS::NativeReactNativeLaunchArguments::Constants::Builder>)constantsToExport {
  return [self getConstants];
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
    return std::make_shared<facebook::react::NativeReactNativeLaunchArgumentsSpecJSI>(params);
}

@end
