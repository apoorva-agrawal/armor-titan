import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { YStack, XStack, H1, H2, Text, Button, Spinner } from 'tamagui';
import { Plus, Calendar, Settings2 } from '@tamagui/lucide-icons';
import { useRouter } from 'expo-router';

import { useUserStore } from '../../src/stores/userStore';
import { useWidgetStore } from '../../src/stores/widgetStore';
import { useWidgetHealthData } from '../../src/hooks/useHealthData';
import { WidgetRenderer } from '../../src/components/widgets';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function getWeekDateRange(): string {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - dayOfWeek);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);

  const formatDate = (date: Date) =>
    date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return `${formatDate(startOfWeek)} - ${formatDate(endOfWeek)}`;
}

export default function HomeScreen() {
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const firstName = user?.name?.split(' ')[0] ?? 'there';
  
  const { layout, isEditMode, setEditMode } = useWidgetStore();
  const { data: healthData, isLoading, error } = useWidgetHealthData({ includeMenstrual: true });

  const visibleWidgets = layout.filter((w) => w.isVisible).sort((a, b) => a.position - b.position);
  const halfWidgets = visibleWidgets.filter((w) => w.size === 'half' && w.widgetId !== 'weeklyUpdate');
  const fullWidgets = visibleWidgets.filter((w) => w.size === 'full' && w.widgetId !== 'weeklyUpdate');

  const renderWidgetGrid = () => {
    if (isLoading) {
      return (
        <YStack padding="$8" alignItems="center" justifyContent="center">
          <Spinner size="large" color="$blue10" />
          <Text marginTop="$2" color="$gray10">Loading health data...</Text>
        </YStack>
      );
    }

    if (error || !healthData) {
      return (
        <YStack borderWidth={1} borderColor="$red6" padding="$4" backgroundColor="$red3" borderRadius="$4">
          <Text color="$red10">Failed to load health data. Please try again.</Text>
        </YStack>
      );
    }

    return (
      <>
        {halfWidgets.length > 0 && (
          <XStack flexWrap="wrap" gap="$3">
            {halfWidgets.map((widget) => (
              <WidgetRenderer
                key={widget.id}
                widgetId={widget.widgetId}
                size={widget.size}
                data={healthData}
                showMenstrual={true}
              />
            ))}
          </XStack>
        )}

        {fullWidgets.map((widget) => (
          <WidgetRenderer
            key={widget.id}
            widgetId={widget.widgetId}
            size={widget.size}
            data={healthData}
            showMenstrual={true}
          />
        ))}
      </>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F2F2F7' }}>
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <YStack padding="$4" gap="$4">
          <YStack gap="$1">
            <Text fontSize="$4" color="$gray10">
              {getGreeting()}
            </Text>
            <H1 size="$8">{firstName}</H1>
          </YStack>

          <YStack
            borderWidth={1}
            borderColor="$blue6"
            padding="$4"
            backgroundColor="$blue5"
            borderRadius="$5"
            pressStyle={{ scale: 0.98 }}
            onPress={() => router.push('/journal/new')}
          >
            <XStack justifyContent="space-between" alignItems="flex-start">
              <YStack flex={1} gap="$2">
                <XStack alignItems="center" gap="$2">
                  <Calendar size={18} color="#007AFF" />
                  <Text fontSize="$2" color="$blue10" fontWeight="600">
                    {getWeekDateRange()}
                  </Text>
                </XStack>
                <H2 size="$5" color="$color">
                  Weekly Update
                </H2>
                <Text fontSize="$3" color="$gray11">
                  Log your progress for this week
                </Text>
              </YStack>
              <Button
                size="$3"
                circular
                icon={<Plus size={20} color="white" />}
                backgroundColor="$blue10"
              />
            </XStack>
          </YStack>

          <YStack gap="$3">
            <XStack justifyContent="space-between" alignItems="center">
              <H2 size="$5">Your Widgets</H2>
              <Button
                size="$2"
                chromeless
                icon={<Settings2 size={16} color="#007AFF" />}
                onPress={() => setEditMode(!isEditMode)}
              >
                <Text color="$blue10">{isEditMode ? 'Done' : 'Edit'}</Text>
              </Button>
            </XStack>

            {renderWidgetGrid()}
          </YStack>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
