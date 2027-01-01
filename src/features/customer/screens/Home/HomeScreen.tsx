import React, { useMemo } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronDown, Search, SlidersHorizontal } from 'lucide-react-native';
import { promoCoffeeBanner, userAvatar } from '../../../../assets/images';
import {
  AppText,
  Chip,
  ProductCard,
  ProductCardSkeleton,
  Skeleton,
} from '../../../../components';
import { COFFEE_CATEGORIES, CoffeeItem } from '../../../../mocks/coffee.mocks';
import { brandColors, radii, spacing, useTheme } from '../../../../theme';
import { createHomeStyles } from './HomeScreen.styles';
import { useHomeScreen } from './useHomeScreen';

export interface HomeScreenProps {
  onSelectCoffee?: (coffee: CoffeeItem) => void;
  onAddCoffee?: (coffee: CoffeeItem) => void;
  onFilterPress?: () => void;
  onAvatarPress?: () => void;
}

export function HomeScreen({
  onSelectCoffee,
  onAddCoffee,
  onFilterPress,
  onAvatarPress,
}: HomeScreenProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createHomeStyles(colors), [colors]);
  const {
    isLoading,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredCoffees,
  } = useHomeScreen();

  const handleCoffeePress = (item: CoffeeItem) => {
    if (onSelectCoffee) {
      onSelectCoffee(item);
      return;
    }
    Alert.alert(item.name, `${item.subtitle} · $ ${item.price.toFixed(2)}`);
  };

  const handleAddPress = (item: CoffeeItem) => {
    if (onAddCoffee) {
      onAddCoffee(item);
      return;
    }
    Alert.alert('Added to bag', `${item.name} added to your order.`);
  };

  const listHeader = (
    <View>
      <View
        style={[
          styles.espressoHeader,
          styles.headerPadding,
          { paddingTop: insets.top + spacing.md },
        ]}
      >
        <View style={styles.rowBetween}>
          <View>
            <AppText variant="bodySm" style={styles.locationLabel}>
              Location
            </AppText>
            <View style={[styles.row, styles.locationRow]}>
              <AppText variant="titleMd" color="onHeaderSurface">
                Bilzen, Tanjungbalai
              </AppText>
              <ChevronDown size={16} color={colors.onHeaderSurface} />
            </View>
          </View>

          <Pressable onPress={onAvatarPress} accessibilityLabel="Profile">
            {isLoading ? (
              <Skeleton width={44} height={44} radius={radii.md} />
            ) : (
              <Image source={userAvatar} style={styles.avatar} />
            )}
          </Pressable>
        </View>

        <View style={[styles.row, styles.searchRow]}>
          <View style={[styles.row, styles.searchBox]}>
            <Search size={18} color={brandColors.muted} />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search coffee"
              placeholderTextColor={brandColors.muted}
              style={styles.searchInput}
              returnKeyType="search"
              testID="home-search-input"
            />
          </View>

          <Pressable
            onPress={onFilterPress}
            accessibilityRole="button"
            accessibilityLabel="Filter coffee menu"
            style={styles.filterButton}
            testID="home-filter-btn"
          >
            <SlidersHorizontal size={20} color={colors.onOverlay} />
          </Pressable>
        </View>
      </View>

      <View style={styles.promoWrapper}>
        {isLoading ? (
          <Skeleton height={144} radius={radii.lg} />
        ) : (
          <View style={styles.promoCard}>
            <Image
              source={promoCoffeeBanner}
              style={styles.fullImage}
              resizeMode="cover"
            />
            <View style={styles.overlayScrim} />
            <View style={[styles.badgePill, styles.promoBadge]}>
              <AppText variant="labelSm" style={styles.promoTitle}>
                Promo
              </AppText>
            </View>
            <AppText variant="headlineLg" style={styles.promoTitle}>
              Buy one get one FREE
            </AppText>
          </View>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipScrollContent}
      >
        {isLoading
          ? [88, 76, 94, 72].map((w, i) => (
              <Skeleton key={i} width={w} height={36} radius={radii.full} />
            ))
          : COFFEE_CATEGORIES.map(category => (
              <Chip
                key={category}
                label={category}
                selected={selectedCategory === category}
                onPress={() => setSelectedCategory(category)}
                testID={`home-chip-${category}`}
              />
            ))}
      </ScrollView>
    </View>
  );

  return (
    <View style={styles.screenRoot}>
      <StatusBar barStyle="light-content" />

      <FlatList<CoffeeItem | null>
        data={
          isLoading
            ? []
            : filteredCoffees.length % 2 === 1
            ? [...filteredCoffees, null]
            : filteredCoffees
        }
        keyExtractor={(item, index) => (item ? item.id : `spacer-${index}`)}
        numColumns={2}
        ListHeaderComponent={listHeader}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) =>
          item ? (
            <ProductCard
              name={item.name}
              subtitle={item.subtitle}
              price={item.price}
              rating={item.rating}
              image={item.image}
              onPress={() => handleCoffeePress(item)}
              onAddPress={() => handleAddPress(item)}
              testID={`home-card-${item.id}`}
            />
          ) : (
            <View style={styles.cardSpacer} />
          )
        }
        ListEmptyComponent={
          isLoading ? (
            <View>
              <View style={[styles.row, styles.gridRow]}>
                <ProductCardSkeleton />
                <ProductCardSkeleton />
              </View>
              <View style={[styles.row, styles.gridRow]}>
                <ProductCardSkeleton />
                <ProductCardSkeleton />
              </View>
            </View>
          ) : (
            <View style={styles.emptyState}>
              <AppText variant="titleMd">No coffees found</AppText>
              <AppText variant="bodySm" color="onSurfaceVariant">
                Try another search or pick &quot;All Coffee&quot;.
              </AppText>
            </View>
          )
        }
      />
    </View>
  );
}
