import React, { useMemo } from 'react';
import { View } from 'react-native';
import { AppText, Button } from '../../../../components';
import { useTheme } from '../../../../theme';
import { createSocialAuthButtonsStyles } from './SocialAuthButtons.styles';
import { AppleIcon, GoogleIcon } from '../../../../assets/icons';

export interface SocialAuthButtonsProps {
  dividerLabel: string;
  onGooglePress: () => void;
  onApplePress: () => void;
}

export function SocialAuthButtons({
  dividerLabel,
  onGooglePress,
  onApplePress,
}: SocialAuthButtonsProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createSocialAuthButtonsStyles(colors), [colors]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.dividerRow}>
        <View style={styles.line} />
        <AppText variant="bodySm" color="onSurfaceVariant">
          {dividerLabel}
        </AppText>
        <View style={styles.line} />
      </View>

      <View style={styles.buttonsRow}>
        <View style={styles.buttonItem}>
          <Button
            variant="secondary"
            label="Google"
            leftIcon={<GoogleIcon size={20} />}
            onPress={onGooglePress}
            testID="social-google-btn"
          />
        </View>
        <View style={styles.buttonItem}>
          <Button
            variant="secondary"
            label="Apple"
            leftIcon={<AppleIcon size={20} />}
            onPress={onApplePress}
            testID="social-apple-btn"
          />
        </View>
      </View>
    </View>
  );
}
