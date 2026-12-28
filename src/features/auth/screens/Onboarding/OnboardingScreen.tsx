import React, { useMemo } from 'react';
import { Animated, Image, Pressable, StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { ArrowRight, Coffee } from 'lucide-react-native';
import { onboardingCoffeeHero } from '../../../../assets/images';
import { AppText, Button } from '../../../../components';
import { brandColors, spacing } from '../../../../theme';
import { createOnboardingStyles } from './OnboardingScreen.styles';
import { useOnboardingScreen } from './useOnboardingScreen';

export interface OnboardingScreenProps {
  onGetStarted: () => void;
  onSignIn: () => void;
}

export function OnboardingScreen({
  onGetStarted,
  onSignIn,
}: OnboardingScreenProps) {
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createOnboardingStyles(), []);
  const { headerAnimated, copyAnimated, ctaAnimated } = useOnboardingScreen();

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      <Image
        source={onboardingCoffeeHero}
        style={styles.heroImage}
        resizeMode="cover"
      />

      <Svg style={styles.scrim} pointerEvents="none">
        <Defs>
          <LinearGradient id="heroScrim" x1="0" y1="0" x2="0" y2="1">
            <Stop
              offset="0"
              stopColor={brandColors.obsidian}
              stopOpacity="0.25"
            />
            <Stop
              offset="0.5"
              stopColor={brandColors.obsidian}
              stopOpacity="0.45"
            />
            <Stop
              offset="1"
              stopColor={brandColors.obsidian}
              stopOpacity="0.96"
            />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#heroScrim)" />
      </Svg>

      <Animated.View
        style={[
          styles.header,
          {
            paddingTop: insets.top + spacing.md,
            opacity: headerAnimated,
            transform: [
              {
                translateY: headerAnimated.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-8, 0],
                }),
              },
            ],
          },
        ]}
      >
        <View style={styles.pill}>
          <Coffee size={16} color={brandColors.cream} />
          <AppText variant="labelSm" color="onHeaderSurface">
            Coffee Cafe
          </AppText>
        </View>
        <View style={styles.pill}>
          <AppText variant="labelSm" color="onHeaderSurface">
            Single Origin
          </AppText>
        </View>
      </Animated.View>

      <View
        style={[
          styles.bottomSection,
          { paddingBottom: insets.bottom + spacing.xl },
        ]}
      >
        <Animated.View
          style={[
            styles.copyBlock,
            {
              opacity: copyAnimated,
              transform: [
                {
                  translateY: copyAnimated.interpolate({
                    inputRange: [0, 1],
                    outputRange: [12, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.accentBar} />
          <AppText
            variant="displayLgMobile"
            color="onHeaderSurface"
            align="center"
          >
            Fall in Love with Coffee in Blissful Delight!
          </AppText>
          <AppText variant="bodyMd" align="center" style={styles.subtitle}>
            Welcome to our cozy coffee corner, where every cup is a delightful
            moment for you.
          </AppText>
        </Animated.View>

        <Animated.View
          style={[
            styles.ctaBlock,
            {
              opacity: ctaAnimated,
              transform: [
                {
                  translateY: ctaAnimated.interpolate({
                    inputRange: [0, 1],
                    outputRange: [12, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Button
            label="Get Started"
            onPress={onGetStarted}
            rightIcon={<ArrowRight size={20} color="#FFFFFF" />}
            style={styles.ctaButton}
            testID="onboarding-get-started"
          />

          <View style={styles.footerRow}>
            <AppText variant="bodySm" style={styles.subtitle}>
              Already have an account?
            </AppText>
            <Pressable onPress={onSignIn} hitSlop={8}>
              <AppText
                variant="labelSm"
                color="onHeaderSurface"
                style={styles.signInLink}
              >
                Sign In
              </AppText>
            </Pressable>
          </View>
        </Animated.View>
      </View>
    </View>
  );
}
