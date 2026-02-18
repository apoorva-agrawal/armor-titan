import { SafeAreaView } from 'react-native-safe-area-context';
import { YStack, H1, Text } from 'tamagui';

export default function CompareScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <YStack flex={1} padding="$4">
        <H1>Compare Progress</H1>
        <Text color="$gray10">Compare your progress photos side by side</Text>
      </YStack>
    </SafeAreaView>
  );
}
