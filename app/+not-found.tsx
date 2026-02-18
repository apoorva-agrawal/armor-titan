import { Link, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { YStack, H1, Text, Button } from 'tamagui';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
        <YStack flex={1} padding="$4" justifyContent="center" alignItems="center" gap="$4">
          <H1>Page Not Found</H1>
          <Text color="$gray10" textAlign="center">
            The page you're looking for doesn't exist.
          </Text>
          <Link href="/" asChild>
            <Button size="$5" theme="active">
              Go to Home
            </Button>
          </Link>
        </YStack>
      </SafeAreaView>
    </>
  );
}
