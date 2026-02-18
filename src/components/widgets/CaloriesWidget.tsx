import React from 'react';
import { YStack, XStack, Text } from 'tamagui';
import { Flame, TrendingUp, TrendingDown, Minus } from '@tamagui/lucide-icons';
import { AnimatedNumber, AnimatedProgress } from '../../animation';
import type { WidgetSize } from '../../types';

interface CaloriesWidgetProps {
  calories: number;
  goal?: number;
  activeMinutes?: number;
  yesterdayCalories?: number;
  size?: WidgetSize;
}

function getTrendIcon(current: number, previous: number) {
  const diff = ((current - previous) / previous) * 100;
  if (diff > 5) return { icon: TrendingUp, color: '$orange10', label: 'Up' };
  if (diff < -5) return { icon: TrendingDown, color: '$gray10', label: 'Down' };
  return { icon: Minus, color: '$gray10', label: 'Stable' };
}

export function CaloriesWidget({
  calories,
  goal = 500,
  activeMinutes,
  yesterdayCalories,
  size = 'half',
}: CaloriesWidgetProps) {
  const progress = Math.min((calories / goal) * 100, 100);
  const isGoalMet = calories >= goal;
  const trend = yesterdayCalories ? getTrendIcon(calories, yesterdayCalories) : null;
  const TrendIcon = trend?.icon;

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
                backgroundColor="$orange3"
                alignItems="center"
                justifyContent="center"
              >
                <Flame size={20} color="$orange10" />
              </YStack>
              <Text fontSize="$3" color="$gray11" fontWeight="600">
                Active Calories
              </Text>
            </XStack>
            {trend && TrendIcon && (
              <XStack alignItems="center" gap="$1">
                <TrendIcon size={16} color={trend.color} />
                <Text fontSize="$2" color={trend.color}>
                  vs yesterday
                </Text>
              </XStack>
            )}
          </XStack>

          <XStack justifyContent="space-between" alignItems="baseline">
            <XStack alignItems="baseline" gap="$1">
              <AnimatedNumber
                value={calories}
                fontSize={40}
                fontWeight="bold"
                format={(v) => v.toLocaleString()}
              />
              <Text fontSize="$3" color="$gray10">
                kcal
              </Text>
            </XStack>
            <Text
              fontSize="$4"
              fontWeight="600"
              color={isGoalMet ? '$green10' : '$orange10'}
            >
              {isGoalMet ? 'Goal met!' : `${(goal - calories).toLocaleString()} to go`}
            </Text>
          </XStack>

          <AnimatedProgress value={progress} color={isGoalMet ? 'success' : 'warning'} />

          {activeMinutes !== undefined && (
            <XStack
              backgroundColor="$gray3"
              padding="$3"
              borderRadius="$3"
              justifyContent="space-between"
            >
              <Text fontSize="$2" color="$gray11">
                Active Minutes
              </Text>
              <Text fontSize="$2" color="$gray12" fontWeight="600">
                {activeMinutes} min
              </Text>
            </XStack>
          )}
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
            backgroundColor="$orange3"
            alignItems="center"
            justifyContent="center"
          >
            <Flame size={16} color="$orange10" />
          </YStack>
          <Text fontSize="$2" color="$gray10">
            Calories
          </Text>
        </XStack>
        <XStack alignItems="baseline" gap="$1">
          <AnimatedNumber
            value={calories}
            fontSize={28}
            fontWeight="bold"
            format={(v) => v.toLocaleString()}
          />
          <Text fontSize="$2" color="$gray10">
            kcal
          </Text>
        </XStack>
        <AnimatedProgress value={progress} size="sm" color={isGoalMet ? 'success' : 'warning'} />
        <Text fontSize="$2" color="$gray10">
          Active calories
        </Text>
      </YStack>
    </YStack>
  );
}
