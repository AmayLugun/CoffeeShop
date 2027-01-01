import React, { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bell, Heart, Home, ShoppingBag, User } from 'lucide-react-native';
import { HomeScreen } from '../features/customer/screens/Home/HomeScreen';
import { FavoritesScreen } from '../features/customer/screens/Favorites/FavoritesScreen';
import { BagScreen } from '../features/customer/screens/Bag/BagScreen';
import { NotificationsScreen } from '../features/customer/screens/Notifications/NotificationsScreen';
import { ProfileScreen } from '../features/customer/screens/Profile/ProfileScreen';
import { createCommonStyles } from '../styles/common.styles';
import { spacing, useTheme } from '../theme';

export type CustomerTabParamList = {
  Home: undefined;
  Favorites: undefined;
  Bag: undefined;
  Notifications: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<CustomerTabParamList>();

const TAB_ICONS: Record<
  keyof CustomerTabParamList,
  React.ComponentType<{ size?: number; color?: string }>
> = {
  Home,
  Favorites: Heart,
  Bag: ShoppingBag,
  Notifications: Bell,
  Profile: User,
};

function CustomerTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const common = useMemo(() => createCommonStyles(colors), [colors]);

  return (
    <View
      style={[
        common.stickyTabBar,
        { paddingBottom: Math.max(insets.bottom, spacing.md) },
      ]}
    >
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const { options } = descriptors[route.key];
        const routeName = route.name as keyof CustomerTabParamList;
        const Icon = TAB_ICONS[routeName];
        const label =
          typeof options.tabBarLabel === 'string'
            ? options.tabBarLabel
            : options.title ?? route.name;

        const handlePress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: isFocused }}
            accessibilityLabel={label}
            onPress={handlePress}
            hitSlop={8}
            style={localStyles.tabButton}
            testID={`tab-${route.name.toLowerCase()}`}
          >
            <Icon
              size={22}
              color={isFocused ? colors.primary : colors.onSurfaceVariant}
            />
            <View
              style={
                isFocused
                  ? common.activeTabIndicator
                  : localStyles.inactiveIndicator
              }
            />
          </Pressable>
        );
      })}
    </View>
  );
}

function renderCustomerTabBar(props: BottomTabBarProps) {
  return <CustomerTabBar {...props} />;
}

export interface CustomerTabsProps {
  onSignOut: () => void;
}

export function CustomerTabs({ onSignOut }: CustomerTabsProps) {
  return (
    <Tab.Navigator
      tabBar={renderCustomerTabBar}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home">
        {({ navigation }) => (
          <HomeScreen onAvatarPress={() => navigation.navigate('Profile')} />
        )}
      </Tab.Screen>
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Bag" component={BagScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Profile">
        {() => <ProfileScreen onSignOut={onSignOut} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

const localStyles = StyleSheet.create({
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  inactiveIndicator: {
    width: 12,
    height: 4,
  },
});
