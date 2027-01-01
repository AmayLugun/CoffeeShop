import { Image, ImageSourcePropType, Pressable, View } from 'react-native';
import { useTheme } from '../../theme';
import { useMemo } from 'react';
import { createProductCardStyles } from './ProductCard.styles';
import { StarRating } from '../StarRating/StarRating';
import { AppText } from '../AppText/AppText';
import { Plus } from 'lucide-react-native';
import { Skeleton } from '../Skeleton/Skeleton';

export interface ProductCardProps {
  name: string;
  subtitle: string;
  price: number;
  rating: number;
  image: ImageSourcePropType;
  onPress: () => void;
  onAddPress?: () => void;
  testID?: string;
}

export function ProductCardSkeleton() {
  const { colors } = useTheme();
  const styles = useMemo(() => createProductCardStyles(colors), [colors]);
  return (
    <View style={styles.card}>
      <Skeleton style={styles.imageWrap} height={undefined} radius={12} />
      <View style={styles.info}>
        <Skeleton width="78%" height={16} />
        <Skeleton width="55%" height={12} />
      </View>
      <View style={styles.footer}>
        <Skeleton width={48} height={18} />
        <Skeleton width={34} height={34} radius={10} />
      </View>
    </View>
  );
}

export function ProductCard({
  name,
  subtitle,
  price,
  rating,
  image,
  onPress,
  onAddPress,
  testID,
}: ProductCardProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createProductCardStyles(colors), [colors]);

  return (
    <Pressable style={styles.card} onPress={onPress} testID={testID}>
      {/*Image*/}
      <View style={styles.imageWrap}>
        <Image source={image} style={styles.image} resizeMode="cover" />
        <View style={styles.ratingOverlay}>
          <StarRating rating={rating} />
        </View>
      </View>
      {/*Info*/}
      <View style={styles.info}>
        <AppText variant="titleMd" numberOfLines={1}>
          {name}
        </AppText>
        <AppText variant="bodySm" numberOfLines={1}>
          {subtitle}
        </AppText>
      </View>
      {/*Footer*/}
      <View style={styles.footer}>
        <AppText variant="titleMd" style={styles.price}>
          ${price.toFixed(2)}
        </AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Add ${name}`}
          onPress={onAddPress}
          hitSlop={6}
          style={styles.addButton}
          testID={testID ? `${testID}-add` : undefined}
        >
          <Plus size={18} color={colors.onPrimary} />
        </Pressable>
      </View>
    </Pressable>
  );
}
