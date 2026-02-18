import { Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { YStack, H1, Text, Button, XStack } from 'tamagui';
import { Shield, Activity, Target, TrendingUp } from '@tamagui/lucide-icons';
import * as Haptics from 'expo-haptics';

export default function WelcomeScreen() {
  const router = useRouter();

  const handleGetStarted = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/(auth)/signup');
  };

  const handleLogin = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/(auth)/login');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <YStack flex={1} padding="$4" justifyContent="space-between">
        <YStack flex={1} justifyContent="center" alignItems="center" gap="$8">
          <YStack
            width={100}
            height={100}
            borderRadius={28}
            backgroundColor="$blue5"
            justifyContent="center"
            alignItems="center"
            shadowColor="$blue10"
            shadowOffset={{ width: 0, height: 8 }}
            shadowOpacity={0.15}
            shadowRadius={16}
          >
            <Shield size={48} color="#007AFF" />
          </YStack>

          <YStack alignItems="center" gap="$3">
            <H1 size="$9" textAlign="center" fontWeight="bold" letterSpacing={-0.5}>
              Armor Titan
            </H1>
            <Text
              color="$gray10"
              textAlign="center"
              fontSize="$5"
              lineHeight={24}
              paddingHorizontal="$2"
            >
              Your personal fitness companion for tracking progress and achieving results
            </Text>
          </YStack>

          <YStack gap="$4" paddingTop="$4" width="100%">
            <FeatureRow
              icon={<Activity size={22} color="#007AFF" />}
              title="Track Health Metrics"
              description="Sync with Apple Health for automatic tracking"
            />
            <FeatureRow
              icon={<Target size={22} color="#007AFF" />}
              title="Set & Achieve Goals"
              description="Personalized goals for your fitness journey"
            />
            <FeatureRow
              icon={<TrendingUp size={22} color="#007AFF" />}
              title="Monitor Progress"
              description="Weekly updates and visual comparisons"
            />
          </YStack>
        </YStack>

        <YStack gap="$3" paddingBottom="$4">
          <Button
            size="$5"
            backgroundColor="$blue10"
            color="white"
            borderRadius={14}
            onPress={handleGetStarted}
            pressStyle={{ opacity: 0.8 }}
          >
            <Text color="white" fontWeight="600" fontSize="$4">
              Get Started
            </Text>
          </Button>

          <Pressable onPress={handleLogin}>
            <YStack
              paddingVertical="$3"
              alignItems="center"
            >
              <Text color="$blue10" fontWeight="500" fontSize="$4">
                I already have an account
              </Text>
            </YStack>
          </Pressable>
        </YStack>
      </YStack>
    </SafeAreaView>
  );
}

interface FeatureRowProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureRow({ icon, title, description }: FeatureRowProps) {
  return (
    <XStack gap="$3" alignItems="center" paddingHorizontal="$2">
      <YStack
        width={44}
        height={44}
        borderRadius={12}
        backgroundColor="$blue2"
        justifyContent="center"
        alignItems="center"
      >
        {icon}
      </YStack>
      <YStack flex={1}>
        <Text fontWeight="600" fontSize="$4" color="$gray12">
          {title}
        </Text>
        <Text fontSize="$3" color="$gray10">
          {description}
        </Text>
      </YStack>
    </XStack>
  );
}
