import React, { useMemo } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { AppText } from '../../../../components';
import { spacing, useTheme } from '../../../../theme';
import { createAuthHeaderStyles } from './AuthHeader.styles';
import { useAuthHeader } from './useAuthHeader';

export interface AuthHeaderProps {
  title: string;
  subtitle: string;
  badgeIcon?: React.ReactNode;
  badgeLabel?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  children: React.ReactNode;
}

export function AuthHeader({
  title,
  subtitle,
  badgeIcon,
  badgeLabel,
  showBackButton = false,
  onBackPress,
  children,
}: AuthHeaderProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createAuthHeaderStyles(colors), [colors]);
  const { translateY, opacity } = useAuthHeader();

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      <KeyboardAvoidingView
        style={styles.root}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View
            style={[styles.header, { paddingTop: insets.top + spacing.md }]}
          >
            {(showBackButton || badgeLabel) && (
              <View style={styles.topRow}>
                {showBackButton && onBackPress && (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Go back"
                    hitSlop={8}
                    onPress={onBackPress}
                    style={styles.backButton}
                  >
                    <ChevronLeft size={22} color={colors.onHeaderSurface} />
                  </Pressable>
                )}
                {badgeLabel && (
                  <View style={styles.badge}>
                    {badgeIcon}
                    <AppText variant="labelSm" color="onHeaderSurface">
                      {badgeLabel}
                    </AppText>
                  </View>
                )}
              </View>
            )}

            <AppText variant="headlineLg" color="onHeaderSurface">
              {title}
            </AppText>
            <AppText
              variant="bodyMd"
              color="onHeaderSurface"
              style={styles.subtitle}
            >
              {subtitle}
            </AppText>
          </View>

          <Animated.View
            style={[
              styles.sheet,
              {
                paddingBottom: insets.bottom + spacing.lg,
                opacity,
                transform: [{ translateY }],
              },
            ]}
          >
            {children}
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
