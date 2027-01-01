import React, { useMemo } from 'react';
import { View } from 'react-native';
import { Star } from 'lucide-react-native';
import { brandColors, useTheme } from '../../theme';
import { AppText } from '../AppText/AppText';
import { createStarRatingStyles } from './StarRating.styles';

export interface StarRatingProps {
  rating: number;
}

export function StarRating({ rating }: StarRatingProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStarRatingStyles(colors), [colors]);

  return (
    <View style={styles.badge}>
      <Star size={12} color={brandColors.caramel} fill={brandColors.caramel} />
      <AppText variant="labelSm" style={styles.text}>
        {rating.toFixed(1)}
      </AppText>
    </View>
  );
}
