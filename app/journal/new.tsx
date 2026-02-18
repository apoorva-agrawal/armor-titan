import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { YStack, H1, Text, Button } from 'tamagui';

export default function NewUpdateScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <YStack flex={1} padding="$4" gap="$4">
        <YStack>
          <H1>New Weekly Update</H1>
          <Text color="$gray10">Record your progress for this week</Text>
        </YStack>

        <YStack flex={1} justifyContent="flex-end">
          <Button size="$5" theme="active" onPress={() => router.back()}>
            Save Update
          </Button>
        </YStack>
      </YStack>
    </SafeAreaView>
  );
}
