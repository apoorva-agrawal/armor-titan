import { useState, useCallback } from 'react';
import { Pressable, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { YStack, H1, H2, Text, Button, XStack, Input, Label, Spinner } from 'tamagui';
import { User, Users, ChevronLeft, Check, Mail, UserCircle } from '@tamagui/lucide-icons';
import * as Haptics from 'expo-haptics';

import { useUserStore } from '../../src/stores/userStore';
import { authService } from '../../src/features/auth';
import type { UserRole } from '../../src/types';

type SignupStep = 'role' | 'details';

interface FormErrors {
  name?: string;
  email?: string;
  general?: string;
}

export default function SignupScreen() {
  const router = useRouter();
  const setUser = useUserStore((state) => state.setUser);
  const setOnboarded = useUserStore((state) => state.setOnboarded);

  const [step, setStep] = useState<SignupStep>('role');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const clearError = (field: keyof FormErrors) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!authService.validateName(name)) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!authService.validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [name, email]);

  const handleRoleSelect = (role: UserRole) => {
    Haptics.selectionAsync();
    setSelectedRole(role);
  };

  const handleContinueToDetails = () => {
    if (selectedRole) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setStep('details');
    }
  };

  const handleSignup = async () => {
    if (!selectedRole || !validateForm()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const result = await authService.signup({
        email: email.trim(),
        name: name.trim(),
        role: selectedRole,
      });

      if (result.success && result.user) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setUser(result.user);
        setOnboarded(true);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        setErrors({ general: result.error || 'Failed to create account' });
      }
    } catch (error) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setErrors({ general: 'An unexpected error occurred. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (step === 'details') {
      setStep('role');
      setErrors({});
    } else {
      router.back();
    }
  };

  const getRoleDescription = (role: UserRole): { title: string; subtitle: string; features: string[] } => {
    if (role === 'trainer') {
      return {
        title: 'Trainer',
        subtitle: 'Manage and guide your clients',
        features: ['Track client progress', 'Leave feedback on updates', 'Monitor multiple clients'],
      };
    }
    return {
      title: 'Individual',
      subtitle: 'Track your own fitness journey',
      features: ['Log weekly updates', 'Track health metrics', 'Connect with a trainer'],
    };
  };

  if (step === 'details') {
    const roleInfo = getRoleDescription(selectedRole!);
    
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <YStack flex={1} padding="$4" gap="$5">
              <Pressable onPress={handleBack} disabled={isLoading}>
                <XStack alignItems="center" gap="$1" opacity={isLoading ? 0.5 : 1}>
                  <ChevronLeft size={20} color="#007AFF" />
                  <Text color="$blue10">Back</Text>
                </XStack>
              </Pressable>

              <YStack gap="$2">
                <XStack alignItems="center" gap="$2">
                  <YStack
                    width={36}
                    height={36}
                    borderRadius={10}
                    backgroundColor="$blue5"
                    justifyContent="center"
                    alignItems="center"
                  >
                    {selectedRole === 'trainer' ? (
                      <Users size={20} color="#007AFF" />
                    ) : (
                      <User size={20} color="#007AFF" />
                    )}
                  </YStack>
                  <Text color="$blue10" fontSize="$3" fontWeight="600">
                    {roleInfo.title}
                  </Text>
                </XStack>
                <H1 size="$8">Create your profile</H1>
                <Text color="$gray10" fontSize="$4">
                  {selectedRole === 'trainer'
                    ? 'Set up your trainer profile to start helping clients'
                    : 'Tell us about yourself to personalize your experience'}
                </Text>
              </YStack>

              {errors.general && (
                <YStack
                  backgroundColor="$red2"
                  padding="$3"
                  borderRadius="$3"
                  borderWidth={1}
                  borderColor="$red6"
                >
                  <Text color="$red10" fontSize="$3">
                    {errors.general}
                  </Text>
                </YStack>
              )}

              <YStack gap="$4">
                <YStack gap="$2">
                  <Label htmlFor="signup-name" fontSize="$3" fontWeight="500">
                    Full Name
                  </Label>
                  <XStack
                    alignItems="center"
                    backgroundColor="$gray2"
                    borderWidth={1}
                    borderColor={errors.name ? '$red9' : '$gray5'}
                    borderRadius={12}
                    paddingHorizontal="$3"
                    height={52}
                    focusStyle={{
                      borderColor: errors.name ? '$red9' : '$blue9',
                      borderWidth: 2,
                    }}
                  >
                    <UserCircle size={20} color="#8E8E93" />
                    <Input
                      id="signup-name"
                      flex={1}
                      placeholder="Enter your full name"
                      placeholderTextColor="$gray9"
                      value={name}
                      onChangeText={(text) => {
                        setName(text);
                        clearError('name');
                      }}
                      autoCapitalize="words"
                      autoCorrect={false}
                      editable={!isLoading}
                      borderWidth={0}
                      backgroundColor="transparent"
                      fontSize="$4"
                      paddingHorizontal="$2"
                    />
                  </XStack>
                  {errors.name && (
                    <Text color="$red10" fontSize="$2">
                      {errors.name}
                    </Text>
                  )}
                </YStack>

                <YStack gap="$2">
                  <Label htmlFor="signup-email" fontSize="$3" fontWeight="500">
                    Email Address
                  </Label>
                  <XStack
                    alignItems="center"
                    backgroundColor="$gray2"
                    borderWidth={1}
                    borderColor={errors.email ? '$red9' : '$gray5'}
                    borderRadius={12}
                    paddingHorizontal="$3"
                    height={52}
                    focusStyle={{
                      borderColor: errors.email ? '$red9' : '$blue9',
                      borderWidth: 2,
                    }}
                  >
                    <Mail size={20} color="#8E8E93" />
                    <Input
                      id="signup-email"
                      flex={1}
                      placeholder="you@example.com"
                      placeholderTextColor="$gray9"
                      value={email}
                      onChangeText={(text) => {
                        setEmail(text);
                        clearError('email');
                      }}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="email"
                      editable={!isLoading}
                      borderWidth={0}
                      backgroundColor="transparent"
                      fontSize="$4"
                      paddingHorizontal="$2"
                    />
                  </XStack>
                  {errors.email && (
                    <Text color="$red10" fontSize="$2">
                      {errors.email}
                    </Text>
                  )}
                </YStack>
              </YStack>

              <YStack flex={1} justifyContent="flex-end" gap="$3" paddingBottom="$2">
                <Button
                  size="$5"
                  backgroundColor="$blue10"
                  color="white"
                  borderRadius={14}
                  disabled={!name.trim() || !email.trim() || isLoading}
                  opacity={name.trim() && email.trim() && !isLoading ? 1 : 0.5}
                  onPress={handleSignup}
                  pressStyle={{ opacity: 0.8 }}
                >
                  {isLoading ? (
                    <XStack gap="$2" alignItems="center">
                      <Spinner size="small" color="white" />
                      <Text color="white" fontWeight="600">
                        Creating Account...
                      </Text>
                    </XStack>
                  ) : (
                    <Text color="white" fontWeight="600" fontSize="$4">
                      Create Account
                    </Text>
                  )}
                </Button>

                <Text color="$gray9" textAlign="center" fontSize="$2" paddingHorizontal="$4">
                  By creating an account, you agree to our Terms of Service and Privacy Policy
                </Text>
              </YStack>
            </YStack>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <YStack flex={1} padding="$4" gap="$5">
        <Pressable onPress={handleBack}>
          <XStack alignItems="center" gap="$1">
            <ChevronLeft size={20} color="#007AFF" />
            <Text color="$blue10">Back</Text>
          </XStack>
        </Pressable>

        <YStack gap="$2">
          <H1 size="$8">Get Started</H1>
          <Text color="$gray10" fontSize="$4">
            How do you want to use Armor Titan?
          </Text>
        </YStack>

        <YStack gap="$4" flex={1}>
          <RoleCard
            role="individual"
            isSelected={selectedRole === 'individual'}
            onSelect={() => handleRoleSelect('individual')}
            icon={<User size={28} color={selectedRole === 'individual' ? '#007AFF' : '#8E8E93'} />}
            title="Individual"
            subtitle="Track your own fitness journey"
            features={['Log weekly updates', 'Track health metrics', 'Connect with a trainer']}
          />

          <RoleCard
            role="trainer"
            isSelected={selectedRole === 'trainer'}
            onSelect={() => handleRoleSelect('trainer')}
            icon={<Users size={28} color={selectedRole === 'trainer' ? '#007AFF' : '#8E8E93'} />}
            title="Trainer"
            subtitle="Manage and guide your clients"
            features={['Track client progress', 'Leave feedback on updates', 'Monitor multiple clients']}
          />
        </YStack>

        <YStack paddingBottom="$2">
          <Button
            size="$5"
            backgroundColor={selectedRole ? '$blue10' : '$gray5'}
            color="white"
            borderRadius={14}
            disabled={!selectedRole}
            opacity={selectedRole ? 1 : 0.5}
            onPress={handleContinueToDetails}
            pressStyle={{ opacity: 0.8 }}
          >
            <Text color="white" fontWeight="600" fontSize="$4">
              Continue
            </Text>
          </Button>
        </YStack>
      </YStack>
    </SafeAreaView>
  );
}

interface RoleCardProps {
  role: UserRole;
  isSelected: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  features: string[];
}

function RoleCard({ isSelected, onSelect, icon, title, subtitle, features }: RoleCardProps) {
  return (
    <Pressable onPress={onSelect}>
      <YStack
        padding="$4"
        borderRadius={16}
        borderWidth={isSelected ? 2 : 1}
        borderColor={isSelected ? '$blue10' : '$gray5'}
        backgroundColor={isSelected ? '$blue2' : '$gray1'}
        gap="$3"
      >
        <XStack gap="$3" alignItems="center">
          <YStack
            width={48}
            height={48}
            borderRadius={14}
            backgroundColor={isSelected ? '$blue5' : '$gray4'}
            justifyContent="center"
            alignItems="center"
          >
            {icon}
          </YStack>
          <YStack flex={1}>
            <H2 size="$5" fontWeight="600">
              {title}
            </H2>
            <Text color="$gray10" fontSize="$3">
              {subtitle}
            </Text>
          </YStack>
          {isSelected && (
            <YStack
              width={24}
              height={24}
              borderRadius={12}
              backgroundColor="$blue10"
              justifyContent="center"
              alignItems="center"
            >
              <Check size={14} color="white" />
            </YStack>
          )}
        </XStack>

        <YStack gap="$2" paddingLeft="$1">
          {features.map((feature, index) => (
            <XStack key={index} alignItems="center" gap="$2">
              <YStack
                width={6}
                height={6}
                borderRadius={3}
                backgroundColor={isSelected ? '$blue9' : '$gray8'}
              />
              <Text color={isSelected ? '$gray12' : '$gray10'} fontSize="$3">
                {feature}
              </Text>
            </XStack>
          ))}
        </YStack>
      </YStack>
    </Pressable>
  );
}
