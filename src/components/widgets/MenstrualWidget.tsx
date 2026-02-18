import React from 'react';
import { YStack, XStack, Text } from 'tamagui';
import { Droplets, Sun, Moon, Sparkles } from '@tamagui/lucide-icons';
import { AnimatedNumber } from '../../animation';
import type { MenstrualData, WidgetSize } from '../../types';

interface MenstrualWidgetProps {
  menstrual: MenstrualData;
  size?: WidgetSize;
}

const phaseConfig = {
  menstrual: {
    icon: Droplets,
    color: '$red10',
    bgColor: '$red3',
    label: 'Menstrual Phase',
    description: 'Focus on rest and gentle activities',
    daysLabel: 'Period day',
  },
  follicular: {
    icon: Sun,
    color: '$yellow10',
    bgColor: '$yellow3',
    label: 'Follicular Phase',
    description: 'Energy is rising - great for new projects',
    daysLabel: 'Day',
  },
  ovulation: {
    icon: Sparkles,
    color: '$green10',
    bgColor: '$green3',
    label: 'Ovulation Phase',
    description: 'Peak energy and social time',
    daysLabel: 'Day',
  },
  luteal: {
    icon: Moon,
    color: '$purple10',
    bgColor: '$purple3',
    label: 'Luteal Phase',
    description: 'Wind down and prioritize self-care',
    daysLabel: 'Day',
  },
} as const;

function getDaysUntilNextPhase(phase: MenstrualData['phase'], dayInCycle: number, cycleLength: number): { phase: string; days: number } {
  const phaseEndDays = {
    menstrual: 5,
    follicular: 13,
    ovulation: 16,
    luteal: cycleLength,
  };

  const nextPhases = {
    menstrual: 'Follicular',
    follicular: 'Ovulation',
    ovulation: 'Luteal',
    luteal: 'Period',
  };

  const endDay = phaseEndDays[phase];
  const daysRemaining = endDay - dayInCycle + 1;

  return {
    phase: nextPhases[phase],
    days: Math.max(0, daysRemaining),
  };
}

export function MenstrualWidget({
  menstrual,
  size = 'full',
}: MenstrualWidgetProps) {
  const config = phaseConfig[menstrual.phase];
  const PhaseIcon = config.icon;
  const progress = (menstrual.dayInCycle / menstrual.cycleLength) * 100;
  const nextPhase = getDaysUntilNextPhase(menstrual.phase, menstrual.dayInCycle, menstrual.cycleLength);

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
                backgroundColor={config.bgColor}
                alignItems="center"
                justifyContent="center"
              >
                <PhaseIcon size={20} color={config.color} />
              </YStack>
              <YStack>
                <Text fontSize="$3" color="$gray11" fontWeight="600">
                  Cycle Tracking
                </Text>
                <Text fontSize="$2" color={config.color} fontWeight="500">
                  {config.label}
                </Text>
              </YStack>
            </XStack>
            <YStack alignItems="flex-end">
              <Text fontSize="$1" color="$gray10">
                Cycle Length
              </Text>
              <Text fontSize="$3" fontWeight="600" color="$gray12">
                {menstrual.cycleLength} days
              </Text>
            </YStack>
          </XStack>

          <XStack justifyContent="space-between" alignItems="center">
            <YStack>
              <XStack alignItems="baseline" gap="$1">
                <Text fontSize="$1" color="$gray10">
                  {config.daysLabel}
                </Text>
              </XStack>
              <XStack alignItems="baseline" gap="$1">
                <AnimatedNumber
                  value={menstrual.dayInCycle}
                  fontSize={40}
                  fontWeight="bold"
                />
                <Text fontSize="$3" color="$gray10">
                  of {menstrual.cycleLength}
                </Text>
              </XStack>
            </YStack>

            <YStack
              backgroundColor="$gray3"
              padding="$3"
              borderRadius="$3"
              alignItems="center"
            >
              <Text fontSize="$1" color="$gray10">
                {nextPhase.phase} in
              </Text>
              <Text fontSize="$5" fontWeight="bold" color="$gray12">
                {nextPhase.days}
              </Text>
              <Text fontSize="$1" color="$gray10">
                days
              </Text>
            </YStack>
          </XStack>

          <YStack gap="$1">
            <XStack height={8} borderRadius={4} backgroundColor="$gray4" overflow="hidden">
              <XStack
                width="17.8%"
                height="100%"
                backgroundColor="$red9"
              />
              <XStack
                width="28.5%"
                height="100%"
                backgroundColor="$yellow9"
              />
              <XStack
                width="10.7%"
                height="100%"
                backgroundColor="$green9"
              />
              <XStack
                flex={1}
                height="100%"
                backgroundColor="$purple9"
              />
            </XStack>
            <XStack position="absolute" width="100%" height={8} alignItems="center" paddingHorizontal="$4" marginTop={12}>
              <XStack
                position="absolute"
                left={`${Math.min(progress, 98)}%`}
                width={4}
                height={16}
                backgroundColor="$color"
                borderRadius={2}
                marginTop={-4}
              />
            </XStack>
            <XStack justifyContent="space-between" marginTop="$2">
              <Text fontSize="$1" color="$gray9">
                Day 1
              </Text>
              <Text fontSize="$1" color="$gray9">
                Day {menstrual.cycleLength}
              </Text>
            </XStack>
          </YStack>

          <YStack
            backgroundColor={config.bgColor}
            padding="$3"
            borderRadius="$3"
          >
            <Text fontSize="$2" color={config.color}>
              {config.description}
            </Text>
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
            backgroundColor={config.bgColor}
            alignItems="center"
            justifyContent="center"
          >
            <PhaseIcon size={16} color={config.color} />
          </YStack>
          <Text fontSize="$2" color="$gray10">
            Cycle
          </Text>
        </XStack>
        <XStack alignItems="baseline" gap="$1">
          <Text fontSize="$6" fontWeight="bold">
            Day {menstrual.dayInCycle}
          </Text>
        </XStack>
        <XStack
          backgroundColor={config.bgColor}
          paddingHorizontal="$2"
          paddingVertical="$1"
          borderRadius="$2"
          alignSelf="flex-start"
        >
          <Text fontSize="$1" color={config.color} fontWeight="500" textTransform="capitalize">
            {menstrual.phase}
          </Text>
        </XStack>
      </YStack>
    </YStack>
  );
}
