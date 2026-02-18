import { ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { YStack, XStack, H1, H2, Text, Card, Button, Separator } from 'tamagui';
import { Plus, Calendar, TrendingUp, ChevronRight } from '@tamagui/lucide-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'steps', label: 'Steps' },
  { id: 'water', label: 'Water' },
  { id: 'sleep', label: 'Sleep' },
  { id: 'calories', label: 'Calories' },
  { id: 'weight', label: 'Weight' },
] as const;

export default function JournalScreen() {
  const router = useRouter();

  const handleAddUpdate = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/journal/new');
  };

  const handleCompare = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/journal/compare');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F2F2F7' }}>
      <YStack flex={1}>
        <XStack
          padding="$4"
          justifyContent="space-between"
          alignItems="center"
          backgroundColor="#F2F2F7"
        >
          <H1>Journal</H1>
          <Button
            size="$3"
            circular
            icon={<Plus size={20} color="white" />}
            backgroundColor="$blue10"
            onPress={handleAddUpdate}
          />
        </XStack>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ flexGrow: 0 }}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
        >
          {CATEGORIES.map((category) => (
            <Pressable key={category.id}>
              <YStack
                paddingHorizontal="$3"
                paddingVertical="$2"
                borderRadius="$3"
                backgroundColor={category.id === 'all' ? '$blue10' : '$background'}
              >
                <Text
                  fontSize="$3"
                  fontWeight="500"
                  color={category.id === 'all' ? 'white' : '$color'}
                >
                  {category.label}
                </Text>
              </YStack>
            </Pressable>
          ))}
        </ScrollView>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          <YStack padding="$4" gap="$4">
            <Card
              bordered
              padding="$4"
              backgroundColor="$background"
              borderRadius="$4"
              pressStyle={{ scale: 0.98 }}
              onPress={handleCompare}
            >
              <XStack alignItems="center" gap="$3">
                <YStack
                  width={44}
                  height={44}
                  borderRadius={12}
                  backgroundColor="$purple5"
                  justifyContent="center"
                  alignItems="center"
                >
                  <TrendingUp size={22} color="#AF52DE" />
                </YStack>
                <YStack flex={1}>
                  <H2 size="$4">Compare Progress</H2>
                  <Text fontSize="$2" color="$gray10">
                    View side-by-side weekly comparisons
                  </Text>
                </YStack>
                <ChevronRight size={20} color="#C7C7CC" />
              </XStack>
            </Card>

            <YStack gap="$3">
              <XStack alignItems="center" gap="$2">
                <Calendar size={18} color="#8E8E93" />
                <Text fontSize="$3" color="$gray10" fontWeight="500">
                  Recent Updates
                </Text>
              </XStack>

              <Card
                bordered
                backgroundColor="$background"
                borderRadius="$4"
                overflow="hidden"
              >
                <YStack padding="$4">
                  <XStack justifyContent="center" alignItems="center" paddingVertical="$6">
                    <YStack alignItems="center" gap="$2">
                      <Calendar size={40} color="#C7C7CC" />
                      <Text fontSize="$4" color="$gray10" textAlign="center">
                        No updates yet
                      </Text>
                      <Text fontSize="$2" color="$gray10" textAlign="center">
                        Tap + to add your first weekly update
                      </Text>
                    </YStack>
                  </XStack>
                </YStack>
              </Card>
            </YStack>
          </YStack>
        </ScrollView>
      </YStack>
    </SafeAreaView>
  );
}
