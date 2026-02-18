import { Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { YStack, XStack, H1, H2, Text, Button, Separator, Avatar } from 'tamagui';
import {
  User,
  Target,
  Bell,
  ChevronRight,
  LogOut,
  Moon,
  Shield,
} from '@tamagui/lucide-icons';
import * as Haptics from 'expo-haptics';

import { useUserStore } from '../../src/stores/userStore';

interface SettingsRowProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  showChevron?: boolean;
  destructive?: boolean;
}

function SettingsRow({
  icon,
  title,
  subtitle,
  onPress,
  showChevron = true,
  destructive = false,
}: SettingsRowProps) {
  return (
    <Pressable onPress={onPress}>
      <XStack
        paddingVertical="$3"
        paddingHorizontal="$4"
        alignItems="center"
        gap="$3"
        backgroundColor="$background"
        hoverStyle={{ backgroundColor: '$gray2' }}
        pressStyle={{ backgroundColor: '$gray3' }}
      >
        <YStack
          width={36}
          height={36}
          borderRadius={8}
          backgroundColor={destructive ? '$red2' : '$gray3'}
          justifyContent="center"
          alignItems="center"
        >
          {icon}
        </YStack>
        <YStack flex={1}>
          <Text
            fontSize="$4"
            fontWeight="500"
            color={destructive ? '$red10' : '$color'}
          >
            {title}
          </Text>
          {subtitle && (
            <Text fontSize="$2" color="$gray10">
              {subtitle}
            </Text>
          )}
        </YStack>
        {showChevron && <ChevronRight size={20} color="#C7C7CC" />}
      </XStack>
    </Pressable>
  );
}

export default function SettingsScreen() {
  const user = useUserStore((state) => state.user);
  const logout = useUserStore((state) => state.logout);

  const handleLogout = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: () => {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          logout();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F2F2F7' }}>
      <YStack flex={1}>
        <YStack padding="$4" backgroundColor="#F2F2F7">
          <H1>Settings</H1>
        </YStack>

        <YStack gap="$4">
          <YStack backgroundColor="$background" borderRadius="$4" marginHorizontal="$4" overflow="hidden">
            <XStack padding="$4" gap="$3" alignItems="center">
              <Avatar circular size="$6" backgroundColor="$blue5">
                <Avatar.Fallback>
                  <User size={28} color="#007AFF" />
                </Avatar.Fallback>
              </Avatar>
              <YStack flex={1}>
                <Text fontSize="$5" fontWeight="600">
                  {user?.name ?? 'User'}
                </Text>
                <Text fontSize="$3" color="$gray10">
                  {user?.email ?? 'user@example.com'}
                </Text>
                <XStack alignItems="center" gap="$1" marginTop="$1">
                  <Shield size={12} color="#007AFF" />
                  <Text fontSize="$2" color="$blue10" textTransform="capitalize">
                    {user?.role ?? 'Individual'}
                  </Text>
                </XStack>
              </YStack>
              <ChevronRight size={20} color="#C7C7CC" />
            </XStack>
          </YStack>

          <YStack>
            <Text
              fontSize="$2"
              color="$gray10"
              paddingHorizontal="$5"
              paddingBottom="$2"
              textTransform="uppercase"
            >
              Preferences
            </Text>
            <YStack backgroundColor="$background" borderRadius="$4" marginHorizontal="$4" overflow="hidden">
              <SettingsRow
                icon={<Target size={20} color="#007AFF" />}
                title="Goals"
                subtitle="Set your fitness targets"
                onPress={() => {}}
              />
              <Separator marginHorizontal="$4" />
              <SettingsRow
                icon={<Bell size={20} color="#FF9500" />}
                title="Notifications"
                subtitle="Reminder settings"
                onPress={() => {}}
              />
              <Separator marginHorizontal="$4" />
              <SettingsRow
                icon={<Moon size={20} color="#5856D6" />}
                title="Appearance"
                subtitle="Light mode"
                onPress={() => {}}
              />
            </YStack>
          </YStack>

          <YStack>
            <Text
              fontSize="$2"
              color="$gray10"
              paddingHorizontal="$5"
              paddingBottom="$2"
              textTransform="uppercase"
            >
              Account
            </Text>
            <YStack backgroundColor="$background" borderRadius="$4" marginHorizontal="$4" overflow="hidden">
              <SettingsRow
                icon={<LogOut size={20} color="#FF3B30" />}
                title="Sign Out"
                onPress={handleLogout}
                showChevron={false}
                destructive
              />
            </YStack>
          </YStack>
        </YStack>
      </YStack>
    </SafeAreaView>
  );
}
