import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { YStack, H1, Text } from 'tamagui';

export default function UpdateDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <YStack flex={1} padding="$4">
        <H1>Update #{id}</H1>
        <Text color="$gray10">View your weekly update details</Text>
      </YStack>
    </SafeAreaView>
  );
}
