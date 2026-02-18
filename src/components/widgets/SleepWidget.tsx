import React from 'react';
import { YStack, XStack, Text } from 'tamagui';
import { Moon, TrendingUp, TrendingDown, Minus } from '@tamagui/lucide-icons';
import { AnimatedNumber, AnimatedProgress } from '../../animation';
import type { SleepData, WidgetSize } from '../../types';

interface SleepWidgetProps {
  sleep: SleepData;
  goal?: number;
  yesterdaySleep?: SleepData;
  size?: WidgetSize;
}

const qualityColors = {
  poor: '$red10',
  fair: '$yellow10',
  good: '$blue10',
  excellent: '$green10',
} as const;

const qualityBgColors = {
  poor: '$red3',
  fair: '$yellow3',
  good: '$blue3',
  excellent: '$green3',
} as const;

function formatHoursMinutes(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function getTrendIcon(current: number, previous: number) {
  const diff = current - previous;
  if (diff > 0.5) return { icon: TrendingUp, color: '$green10', label: 'More' };
  if (diff < -0.5) return { icon: TrendingDown, color: '$red10', label: 'Less' };
  return { icon: Minus, color: '$gray10', label: 'Same' };
}

export function SleepWidget({
  sleep,
  goal = 8,
  yesterdaySleep,
  size = 'full',
}: SleepWidgetProps) {
  const progress = Math.min((sleep.totalHours / goal) * 100, 100);
  const trend = yesterdaySleep
    ? getTrendIcon(sleep.totalHours, yesterdaySleep.totalHours)
    : null;
  const TrendIcon = trend?.icon;
  const qualityColor = qualityColors[sleep.quality];
  const qualityBgColor = qualityBgColors[sleep.quality];

  if (size === 'full') {
    return (
      <YStack
        borderWidth={1}
        borderColor="$borderColor"
        padding="$4"
        backgroundColor="$background"
        borderRadius="$4"
      >
        <YStack gap="$3">
          <XStack justifyContent="space-between" alignItems="center">
            <XStack alignItems="center" gap="$2">
              <YStack
                width={36}
                height={36}
                borderRadius="$3"
                backgroundColor="$purple3"
                alignItems="center"
                justifyContent="center"
              >
                <Moon size={20} color="$purple10" />
              </YStack>
              <Text fontSize="$3" color="$gray11" fontWeight="600">
                Sleep
              </Text>
            </XStack>
            <XStack
              backgroundColor={qualityBgColor}
              paddingHorizontal="$3"
              paddingVertical="$1"
              borderRadius="$4"
            >
              <Text fontSize="$2" color={qualityColor} fontWeight="600" textTransform="capitalize">
                {sleep.quality}
              </Text>
            </XStack>
          </XStack>

          <XStack justifyContent="space-between" alignItems="baseline">
            <XStack alignItems="baseline" gap="$1">
              <AnimatedNumber
                value={sleep.totalHours}
                fontSize={40}
                fontWeight="bold"
                format={(v) => v.toFixed(1)}
              />
              <Text fontSize="$3" color="$gray10">
                hrs
              </Text>
            </XStack>
            {trend && TrendIcon && (
              <XStack alignItems="center" gap="$1">
                <TrendIcon size={16} color={trend.color} />
                <Text fontSize="$2" color={trend.color}>
                  {trend.label} than yesterday
                </Text>
              </XStack>
            )}
          </XStack>

          <AnimatedProgress
            value={progress}
            color={sleep.totalHours >= goal ? 'success' : 'primary'}
          />

          <XStack gap="$2" flexWrap="wrap">
            <YStack
              flex={1}
              minWidth={80}
              backgroundColor="$blue3"
              padding="$2"
              borderRadius="$3"
              alignItems="center"
            >
              <Text fontSize="$1" color="$blue11">
                Deep
              </Text>
              <Text fontSize="$3" fontWeight="600" color="$blue11">
                {formatHoursMinutes(sleep.deepSleepHours)}
              </Text>
            </YStack>
            <YStack
              flex={1}
              minWidth={80}
              backgroundColor="$purple3"
              padding="$2"
              borderRadius="$3"
              alignItems="center"
            >
              <Text fontSize="$1" color="$purple11">
                REM
              </Text>
              <Text fontSize="$3" fontWeight="600" color="$purple11">
                {formatHoursMinutes(sleep.remSleepHours)}
              </Text>
            </YStack>
            <YStack
              flex={1}
              minWidth={80}
              backgroundColor="$gray3"
              padding="$2"
              borderRadius="$3"
              alignItems="center"
            >
              <Text fontSize="$1" color="$gray11">
                Light
              </Text>
              <Text fontSize="$3" fontWeight="600" color="$gray11">
                {formatHoursMinutes(sleep.lightSleepHours)}
              </Text>
            </YStack>
            <YStack
              flex={1}
              minWidth={80}
              backgroundColor="$yellow3"
              padding="$2"
              borderRadius="$3"
              alignItems="center"
            >
              <Text fontSize="$1" color="$yellow11">
                Awake
              </Text>
              <Text fontSize="$3" fontWeight="600" color="$yellow11">
                {sleep.awakeMinutes}m
              </Text>
            </YStack>
          </XStack>
        </YStack>
      </YStack>
    );
  }

  return (
    <YStack
      flex={1}
      minWidth="45%"
      borderWidth={1}
      borderColor="$borderColor"
      padding="$4"
      backgroundColor="$background"
      borderRadius="$4"
    >
      <YStack gap="$2">
        <XStack alignItems="center" justifyContent="space-between">
          <XStack alignItems="center" gap="$2">
            <YStack
              width={28}
              height={28}
              borderRadius="$2"
              backgroundColor="$purple3"
              alignItems="center"
              justifyContent="center"
            >
              <Moon size={16} color="$purple10" />
            </YStack>
            <Text fontSize="$2" color="$gray10">
              Sleep
            </Text>
          </XStack>
        </XStack>
        <XStack alignItems="baseline" gap="$1">
          <AnimatedNumber
            value={sleep.totalHours}
            fontSize={28}
            fontWeight="bold"
            format={(v) => v.toFixed(1)}
          />
          <Text fontSize="$2" color="$gray10">
            hrs
          </Text>
        </XStack>
        <XStack
          backgroundColor={qualityBgColor}
          paddingHorizontal="$2"
          paddingVertical="$1"
          borderRadius="$2"
          alignSelf="flex-start"
        >
          <Text fontSize="$1" color={qualityColor} fontWeight="500" textTransform="capitalize">
            {sleep.quality}
          </Text>
        </XStack>
      </YStack>
    </YStack>
  );
}
