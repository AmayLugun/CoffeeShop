import React, { useMemo } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';
import { AppText } from '../../../../components';
import { createCommonStyles } from '../../../../styles/common.styles';
import { spacing, useTheme } from '../../../../theme';

export function FavoritesScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const common = useMemo(() => createCommonStyles(colors), [colors]);

  return (
    <View style={common.screenRoot}>
      <StatusBar barStyle="light-content" />
      <View style={[common.headerBar, { paddingTop: insets.top + spacing.md }]}>
        <AppText variant="headlineLg" color="onHeaderSurface">
          Favorites
        </AppText>
      </View>

      <View style={[common.emptyState, localStyles.center]}>
        <View style={common.iconBoxTinted}>
          <Heart size={20} color={colors.primary} />
        </View>
        <AppText variant="titleMd">No favorites yet</AppText>
        <AppText
          variant="bodySm"
          color="onSurfaceVariant"
          style={localStyles.subtitle}
        >
          Save coffees you love to reorder them faster.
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
