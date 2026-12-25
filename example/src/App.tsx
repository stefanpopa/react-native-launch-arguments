import { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { LaunchArguments } from '@adeptus_artifex/react-native-launch-arguments';

const args = LaunchArguments.value();

export default function App() {
  const [latest, setLatest] = useState<object>();

  useEffect(() => {
    const subscription = LaunchArguments.addListener(setLatest);
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Text>Arguments: {JSON.stringify(args)}</Text>
      <Text>Raw: {JSON.stringify(LaunchArguments.raw())}</Text>
      {latest && <Text>New intent: {JSON.stringify(latest)}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
