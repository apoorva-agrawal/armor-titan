import React from 'react';
import { YStack, XStack, Text } from 'tamagui';
import { Footprints, TrendingUp, TrendingDown, Minus } from '@tamagui/lucide-icons';
import { AnimatedNumber, AnimatedProgress } from '../../animation';
import type { WidgetSize } from '../../types';

interface StepsWidgetProps {
  steps: number;
  goal: number;
  yesterdaySteps?: number;
  weeklyAverage?: number;
  size?: WidgetSize;
}

function getTrendIcon(current: number, previous: number) {
  const diff = ((current - previous) / previous) * 100;
  if (diff > 5) return { icon: TrendingUp, color: '$green10', label: 'Up' };
  if (diff < -5) return { icon: TrendingDown, color: '$red10', label: 'Down' };
  return { icon: Minus, color: '$gray10', label: 'Stable' };
}

export function StepsWidget({
  steps,
  goal,
  yesterdaySteps,
  weeklyAverage,
  size = 'half',
}: StepsWidgetProps) {
  const progress = Math.min((steps / goal) * 100, 100);
  const remaining = Math.max(goal - steps, 0);
  const isGoalMet = steps >= goal;
  const trend = yesterdaySteps ? getTrendIcon(steps, yesterdaySteps) : null;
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
                backgroundColor="$green3"
                alignItems="center"
                justifyContent="center"
              >
                <Footprints size={20} color="$green10" />
              </YStack>
              <Text fontSize="$3" color="$gray11" fontWeight="600">
                Steps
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
                value={steps}
                fontSize={40}
                fontWeight="bold"
                format={(v) => v.toLocaleString()}
              />
              <Text fontSize="$3" color="$gray10">
                / {goal.toLocaleString()}
              </Text>
            </XStack>
            <Text
              fontSize="$4"
              fontWeight="600"
              color={isGoalMet ? '$green10' : '$blue10'}
            >
              {isGoalMet ? 'Goal met!' : `${remaining.toLocaleString()} to go`}
            </Text>
          </XStack>

          <AnimatedProgress value={progress} color={isGoalMet ? 'success' : 'primary'} />

          {weeklyAverage !== undefined && (
            <XStack justifyContent="space-between">
              <Text fontSize="$2" color="$gray10">
                Weekly Average
              </Text>
              <Text fontSize="$2" color="$gray11" fontWeight="500">
                {weeklyAverage.toLocaleString()} steps/day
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
            backgroundColor="$green3"
            alignItems="center"
            justifyContent="center"
          >
            <Footprints size={16} color="$green10" />
          </YStack>
          <Text fontSize="$2" color="$gray10">
            Steps
          </Text>
        </XStack>
        <AnimatedNumber
          value={steps}
          fontSize={28}
          fontWeight="bold"
          format={(v) => v.toLocaleString()}
        />
        <AnimatedProgress value={progress} size="sm" color={isGoalMet ? 'success' : 'primary'} />
        <Text fontSize="$2" color="$gray10">
          Goal: {goal.toLocaleString()}
        </Text>
      </YStack>
    </YStack>
  );
}
