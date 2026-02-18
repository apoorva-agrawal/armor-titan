import React from 'react';
import { YStack, XStack, Text } from 'tamagui';
import { Brain, Heart, TrendingUp, TrendingDown, Minus } from '@tamagui/lucide-icons';
import { AnimatedNumber, AnimatedProgress } from '../../animation';
import type { WidgetSize } from '../../types';
import type { StressData } from '../../services/health/dummyData';

interface StressWidgetProps {
  stress: StressData;
  yesterdayStress?: StressData;
  size?: WidgetSize;
}

const levelColors = {
  low: '$green10',
  moderate: '$yellow10',
  high: '$orange10',
  very_high: '$red10',
} as const;

const levelBgColors = {
  low: '$green3',
  moderate: '$yellow3',
  high: '$orange3',
  very_high: '$red3',
} as const;

const levelLabels = {
  low: 'Low',
  moderate: 'Moderate',
  high: 'High',
  very_high: 'Very High',
} as const;

function getTrendIcon(current: number, previous: number) {
  const diff = current - previous;
  if (diff > 5) return { icon: TrendingUp, color: '$red10', label: 'Higher' };
  if (diff < -5) return { icon: TrendingDown, color: '$green10', label: 'Lower' };
  return { icon: Minus, color: '$gray10', label: 'Same' };
}

export function StressWidget({
  stress,
  yesterdayStress,
  size = 'half',
}: StressWidgetProps) {
  const trend = yesterdayStress
    ? getTrendIcon(stress.level, yesterdayStress.level)
    : null;
  const TrendIcon = trend?.icon;
  const levelColor = levelColors[stress.label];
  const levelBgColor = levelBgColors[stress.label];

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
                backgroundColor="$pink3"
                alignItems="center"
                justifyContent="center"
              >
                <Brain size={20} color="$pink10" />
              </YStack>
              <Text fontSize="$3" color="$gray11" fontWeight="600">
                Stress Level
              </Text>
            </XStack>
            <XStack
              backgroundColor={levelBgColor}
              paddingHorizontal="$3"
              paddingVertical="$1"
              borderRadius="$4"
            >
              <Text fontSize="$2" color={levelColor} fontWeight="600">
                {levelLabels[stress.label]}
              </Text>
            </XStack>
          </XStack>

          <XStack justifyContent="space-between" alignItems="center">
            <YStack>
              <XStack alignItems="baseline" gap="$1">
                <AnimatedNumber
                  value={stress.level}
                  fontSize={40}
                  fontWeight="bold"
                />
                <Text fontSize="$3" color="$gray10">
                  / 100
                </Text>
              </XStack>
              {trend && TrendIcon && (
                <XStack alignItems="center" gap="$1" marginTop="$1">
                  <TrendIcon size={14} color={trend.color} />
                  <Text fontSize="$2" color={trend.color}>
                    {trend.label} than yesterday
                  </Text>
                </XStack>
              )}
            </YStack>

            <YStack
              backgroundColor="$red3"
              padding="$3"
              borderRadius="$3"
              alignItems="center"
            >
              <XStack alignItems="center" gap="$1">
                <Heart size={14} color="$red10" />
                <Text fontSize="$1" color="$red11">
                  HRV
                </Text>
              </XStack>
              <Text fontSize="$4" fontWeight="600" color="$red11">
                {stress.heartRateVariability}
              </Text>
              <Text fontSize="$1" color="$red10">
                ms
              </Text>
            </YStack>
          </XStack>

          <YStack gap="$1">
            <AnimatedProgress
              value={stress.level}
              color={stress.level > 50 ? 'danger' : stress.level > 25 ? 'warning' : 'success'}
            />
            <XStack justifyContent="space-between">
              <Text fontSize="$1" color="$gray9">
                Relaxed
              </Text>
              <Text fontSize="$1" color="$gray9">
                Stressed
              </Text>
            </XStack>
          </YStack>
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
        <XStack alignItems="center" gap="$2">
          <YStack
            width={28}
            height={28}
            borderRadius="$2"
            backgroundColor="$pink3"
            alignItems="center"
            justifyContent="center"
          >
            <Brain size={16} color="$pink10" />
          </YStack>
          <Text fontSize="$2" color="$gray10">
            Stress
          </Text>
        </XStack>
        <XStack alignItems="baseline" gap="$1">
          <AnimatedNumber
            value={stress.level}
            fontSize={28}
            fontWeight="bold"
          />
          <Text fontSize="$2" color="$gray10">
            / 100
          </Text>
        </XStack>
        <XStack
          backgroundColor={levelBgColor}
          paddingHorizontal="$2"
          paddingVertical="$1"
          borderRadius="$2"
          alignSelf="flex-start"
        >
          <Text fontSize="$1" color={levelColor} fontWeight="500">
            {levelLabels[stress.label]}
          </Text>
        </XStack>
      </YStack>
    </YStack>
  );
}
