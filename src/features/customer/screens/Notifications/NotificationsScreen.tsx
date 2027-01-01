import React, { useMemo } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bell } from 'lucide-react-native';
import { AppText } from '../../../../components';
import { createCommonStyles } from '../../../../styles/common.styles';
import { spacing, useTheme } from '../../../../theme';

export function NotificationsScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const common = useMemo(() => createCommonStyles(colors), [colors]);

  return (
    <View style={common.screenRoot}>
      <StatusBar barStyle="light-content" />
      <View style={[common.headerBar, { paddingTop: insets.top + spacing.md }]}>
        <AppText variant="headlineLg" color="onHeaderSurface">
          Notifications
        </AppText>
      </View>

      <View style={[common.emptyState, localStyles.center]}>
        <View style={common.iconBoxTinted}>
          <Bell size={20} color={colors.primary} />
        </View>
        <AppText variant="titleMd">All caught up</AppText>
        <AppText
          variant="bodySm"
          color="onSurfaceVariant"
          style={localStyles.subtitle}
        >
          Order updates and promo alerts will appear here.
        </AppText>
      </View>
    </View>
  );
}

const localStyles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.sm,
  },
  subtitle: {
    textAlign: 'center',
  },
});
