import { useState, useCallback } from 'react';
import { Pressable, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { YStack, H1, Text, Button, Input, Label, XStack, Spinner } from 'tamagui';
import { ChevronLeft, Mail } from '@tamagui/lucide-icons';
import * as Haptics from 'expo-haptics';

import { useUserStore } from '../../src/stores/userStore';
import { authService } from '../../src/features/auth';

interface FormErrors {
  email?: string;
  general?: string;
}

export default function LoginScreen() {
  const router = useRouter();
  const setUser = useUserStore((state) => state.setUser);
  const setOnboarded = useUserStore((state) => state.setOnboarded);

  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const clearError = (field: keyof FormErrors) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!authService.validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [email]);

  const handleLogin = async () => {
    if (!validateForm()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const result = await authService.login({ email: email.trim() });

      if (result.success && result.user) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setUser(result.user);
        setOnboarded(true);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        setErrors({ general: result.error || 'Failed to sign in' });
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
    router.back();
  };

  const handleCreateAccount = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.replace('/(auth)/signup');
  };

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
              <H1 size="$8">Welcome Back</H1>
              <Text color="$gray10" fontSize="$4">
                Sign in with your email to continue your journey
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
                <Label htmlFor="login-email" fontSize="$3" fontWeight="500">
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
                    id="login-email"
                    flex={1}
                    placeholder="you@example.com"
                    placeholderTextColor="$gray9"
                    value={email}
                    onChangeText={(text) => {
                      setEmail(text);
                      clearError('email');
                      clearError('general');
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
                    onSubmitEditing={handleLogin}
                    returnKeyType="go"
                  />
                </XStack>
                {errors.email && (
                  <Text color="$red10" fontSize="$2">
                    {errors.email}
                  </Text>
                )}
              </YStack>
            </YStack>

            <YStack flex={1} justifyContent="flex-end" gap="$4" paddingBottom="$2">
              <Button
                size="$5"
                backgroundColor="$blue10"
                color="white"
                borderRadius={14}
                disabled={!email.trim() || isLoading}
                opacity={email.trim() && !isLoading ? 1 : 0.5}
                onPress={handleLogin}
                pressStyle={{ opacity: 0.8 }}
              >
                {isLoading ? (
                  <XStack gap="$2" alignItems="center">
                    <Spinner size="small" color="white" />
                    <Text color="white" fontWeight="600">
                      Signing In...
                    </Text>
                  </XStack>
                ) : (
                  <Text color="white" fontWeight="600" fontSize="$4">
                    Sign In
                  </Text>
                )}
              </Button>

              <YStack alignItems="center" gap="$2">
                <Text color="$gray9" fontSize="$3">
                  Don't have an account?
                </Text>
                <Pressable onPress={handleCreateAccount} disabled={isLoading}>
                  <Text
                    color="$blue10"
                    fontSize="$3"
                    fontWeight="600"
                    opacity={isLoading ? 0.5 : 1}
                  >
                    Create Account
                  </Text>
                </Pressable>
              </YStack>
            </YStack>
          </YStack>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
