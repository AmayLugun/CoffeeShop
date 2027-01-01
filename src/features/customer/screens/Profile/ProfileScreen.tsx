import React, { useMemo } from 'react';
import { Image, StatusBar, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { userAvatar } from '../../../../assets/images';
import { AppText, Button } from '../../../../components';
import { useAuth } from '../../../../context/AuthContext';
import { createCommonStyles } from '../../../../styles/common.styles';
import { spacing, useTheme } from '../../../../theme';

export interface ProfileScreenProps {
  onSignOut: () => void;
}

export function ProfileScreen({ onSignOut }: ProfileScreenProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const common = useMemo(() => createCommonStyles(colors), [colors]);

  return (
    <View style={common.screenRoot}>
      <StatusBar barStyle="light-content" />
      <View style={[common.headerBar, { paddingTop: insets.top + spacing.md }]}>
        <AppText variant="headlineLg" color="onHeaderSurface">
          Profile
        </AppText>
      </View>

      <View style={common.pageContent}>
        <View style={[common.card, common.row, localStyles.profileCard]}>
          <Image source={userAvatar} style={common.avatar} />
          <View style={localStyles.info}>
            <AppText variant="titleMd" numberOfLines={1}>
              {user?.fullName ?? 'Coffee Lover'}
            </AppText>
            <AppText variant="bodySm" color="onSurfaceVariant" numberOfLines={1}>
              {user?.email ?? user?.phone ?? 'Guest account'}
            </AppText>
          </View>
        </View>

        <Button
          variant="secondary"
          label="Sign Out"
          onPress={onSignOut}
          testID="profile-signout-btn"
        />
      </View>
    </View>
  );
}

const localStyles = StyleSheet.create({
  profileCard: {
    gap: spacing.md,
  },
  info: {
    flex: 1,
    gap: 2,
  },
});
