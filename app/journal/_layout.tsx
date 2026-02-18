import { Stack } from 'expo-router';

export default function JournalLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#FFFFFF',
        },
        headerTintColor: '#007AFF',
        headerTitleStyle: {
          fontWeight: '600',
        },
        headerShadowVisible: false,
        headerBackTitle: 'Back',
        contentStyle: {
          backgroundColor: '#FFFFFF',
        },
      }}
    >
      <Stack.Screen
        name="[id]"
        options={{
          title: 'Update Details',
        }}
      />
      <Stack.Screen
        name="new"
        options={{
          title: 'New Update',
          presentation: 'modal',
          headerStyle: {
            backgroundColor: '#F2F2F7',
          },
        }}
      />
      <Stack.Screen
        name="compare"
        options={{
          title: 'Compare Progress',
        }}
      />
    </Stack>
  );
}
