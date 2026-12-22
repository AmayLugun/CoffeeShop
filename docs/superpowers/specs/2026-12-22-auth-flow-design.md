# JavaGem Coffee — Auth Flow Design (Learning & Production Foundation)

**Date:** 2026-12-22  
**Project:** `/Volumes/ReactNativeDev/React Native/CoffeeShop` (React Native `0.89.0`, React `19.3.0`, TypeScript `6.0.3`, bare CLI)  
**Stitch Reference:** `Coffee Shop App Auth Flow` (`projects/642616950820365313`) — *JavaGem Coffee — Design System*  
**Status:** Approved — ready for implementation plan

---

## 1. Intent & Why

Build a production-ready **JavaGem Coffee** authentication flow for both Android and iOS that faithfully implements the Stitch design (`DESIGN.md`, 4 component specs, 7 screens) while serving as a hands-on, senior-developer-led learning project covering:

- React Native fundamentals (layout with Flexbox, `StyleSheet`, `Platform` differences, keyboard handling, safe areas, native font & icon setup).
- Core React hooks (`useState`, `useEffect`, `useRef`, `useContext`, custom hooks).
- TypeScript & JavaScript patterns (discriminated unions, strict prop typing, pure validation functions, formatting helpers, typed navigation params).
- Clean, feature-based folder architecture designed so a real backend API (e.g., Python FastAPI later) can be dropped in without rewriting screens.

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- Implement all **7 Stitch auth screens** with crisp fidelity to the JavaGem Coffee design system (two-tone espresso `#313131` headers + overlapping rounded `#FFF8F5` light form sheets, warm caramel-terracotta accents, Sora font, vector icons).
- Organize code using a strict **feature-based architecture** (`src/features/<feature>/` with self-contained `components/`, `hooks/`, `screens/`, `context/`, `types.ts`, `validation.ts`, and `index.ts` barrel exports).
- Enforce **clean separation of concerns**: UI markup (`.tsx`), styling (`.styles.ts` theme-aware factory), and state/event-handler logic (`use<Name>.ts` hooks for stateful screens/components) live in **separate files**.
- Add **smooth 60fps animations** using React Native's built-in **`Animated` API** (`useNativeDriver: true`) tuned to Stitch `DESIGN.md`'s motion timings (`120ms` state changes, `240ms` surface entrances) — zero extra native dependency risk on RN `0.89` SPM.
- Implement **role-based routing (RBAC)** with unauthenticated `AuthNavigator` plus role-isolated post-auth stacks (`customer`, `barista`, `admin`) and a reusable `RoleGuard` / role-config map. Include lightweight placeholder Home screens for each role so every route can be tested end-to-end with a Sign Out button and dev-only role switcher.
- Build reusable, strictly typed **common components** in `src/components/` (design-system primitives) and auth-scoped widgets in `src/features/auth/components/` before composing screens.
- Support client-side form validation, password visibility toggles, Email/Phone tab switching, country code picker (`US +1`, `UK +44`, `ID +62`, `AU +61`), 4-digit OTP box auto-focus/backspace/paste handling, 45-second resend countdown timer, and live password strength requirement checks.
- Deliver the implementation in small, sequential **teaching milestones** explaining the *why* behind each React Native / TS / JS concept as it is written.
- Support both **light and dark color tokens** in `src/theme/` (matching `DESIGN.md`) and automatically adapt to device color scheme via `useColorScheme()`.
- Bundle **Sora** font weights and a vector icon library natively for both Android and iOS.

### Non-Goals (For This Phase)
- **No backend API or network layer** (user requested "from the time being no api"). No `fetch`, Axios, mock HTTP server, JWT storage, or Python FastAPI backend yet.
- **No real OAuth/SSO** for Google or Apple buttons (tapping shows a clear inline notice / demo alert explaining social auth will be wired when a backend is added).
- **No persistent session storage** across app restarts yet (in-memory `AuthContext` state only; avoids adding AsyncStorage/Keychain before the API phase).
- **No full coffee menu/cart features** (`src/features/menu/types.ts` stays untouched).
- **No heavy form/state/styling libraries** (`react-hook-form`, `zod`, `zustand`, `nativewind`).
- **No `react-native-reanimated` in this phase** (built-in `Animated` API covers all auth transitions smoothly at 60fps without adding SPM/Babel plugin complexity; Reanimated can be introduced later for gesture-heavy menu/cart sheets).

### Anti-Goals
- Do not hide fundamentals (`useState`, `StyleSheet`, controlled inputs, plain TS validation) behind third-party abstractions.
- Do not hardcode raw hex colors, spacing numbers, or font names inside screen files when theme tokens apply.
- Do not leave dead buttons — every visible link, tab, toggle, and CTA must trigger a meaningful state change, navigation step, validation message, or clear placeholder feedback.

## 3. Constraints

- **Bare React Native CLI** (`0.89.0`) with **React `19.3.0`** and **TypeScript `6.0.3`** (strict config extending `@react-native/typescript-config`). **No Expo** — do not introduce Expo packages (`expo-font`, `expo-linear-gradient`, `expo-router`, etc.). Teach real bare RN CLI workflows throughout: Metro bundler, `npm run ios` / `npm run android`, native font registration (`Info.plist` + Xcode Resources / Android `assets/fonts/`), Gradle, and iOS SPM autolinking.
- **iOS dependency manager:** Uses React Native `0.89`'s **Swift Package Manager (SPM)** setup (`ios/ReactNativeSPM/ReactNativeSPM.xcconfig`, `ios/CoffeeShop.xcodeproj/.spm-injected.json`) — **not** CocoaPods (`ios/Podfile` is unused; no `ios/Pods/` exists). Do not assume `pod install`. Milestone 1 verifies SPM autolinking compatibility for each native dependency (`react-native-screens`, `react-native-svg`); keep SPM unless a package genuinely cannot build under it.
- **Existing installed packages:** `react-native-safe-area-context` (`^5.5.2`).
- **Existing folders:** `src/app`, `src/assets`, `src/components`, `src/features/menu/types.ts` (empty, leave intact), `src/mocks`, `src/theme`.
- **Both iOS and Android** must run cleanly (`KeyboardAvoidingView`, safe area insets, Android back button / hardware elevation vs iOS shadow, font linking on both platforms).
- **Source of truth:** Stitch project `projects/642616950820365313` (`DESIGN.md`, 4 component specs, 7 screen HTML files, and `images/onboarding_coffee_hero.jpg`) is the visual and copy source of truth. Any explicit decisions documented in this spec override minor conflicts in the Stitch HTML (for example, dark-mode `AuthHeader` tint and `CountryCodePicker` reuse on `SignIn`'s Phone tab).
- **Git branch:** Work stays on `dev`.

## 4. Approaches Considered

| Approach | Summary | Trade-offs | Outcome |
|---|---|---|---|
| **A. Production RN stack, taught layer-by-layer** | `@react-navigation/native` + `@react-navigation/native-stack`, pure `StyleSheet` + typed `src/theme/` tokens, React hooks + lightweight `AuthContext`, pure TS validation, bundled **Sora** fonts + vector icons. | One native install + SPM/Gradle rebuild step, but teaches the exact stack used in production RN apps. | **Chosen by user** |
| **B. Zero new native packages** | `useState` screen switcher instead of React Navigation, system fonts, Unicode/text icons. | Zero rebuilds upfront, but loses native stack gestures, brand typography, and production navigation skills. | Rejected |
| **C. Heavy libraries upfront** | `react-hook-form`, `zod`, `zustand`, `nativewind`. | Faster once fundamentals are mastered, but hides `useState`, `StyleSheet`, and plain TS logic. | Rejected |

## 5. Architecture & Folder Structure

Follows the user's existing `src/` scaffold cleanly:

```text
src/
├── app/
│   ├── navigation/
│   │   ├── RootNavigator.tsx      # Switches Auth vs Customer/Barista/Admin stacks by user role
│   │   ├── AuthNavigator.tsx      # Native stack for the 7 auth screens
│   │   ├── CustomerNavigator.tsx  # Native stack for customer role (placeholder home)
│   │   ├── BaristaNavigator.tsx   # Native stack for barista role (placeholder home)
│   │   ├── AdminNavigator.tsx     # Native stack for admin role (placeholder home)
│   │   ├── RoleGuard.tsx          # Reusable permission guard + ROLE_CONFIG map
│   │   └── types.ts               # AuthStackParamList, CustomerStackParamList, BaristaStackParamList, AdminStackParamList
│   └── App.tsx                    # SafeAreaProvider + ThemeProvider + AuthProvider + RootNavigator
├── assets/
│   ├── fonts/                     # Sora-Regular.ttf, Sora-Medium.ttf, Sora-SemiBold.ttf, Sora-Bold.ttf
│   └── images/
│       ├── onboarding_coffee_hero.jpg   # Downloaded from Stitch project
│       └── roastery_onboarding_hero.jpg # Optional alternate hero asset from Stitch
├── components/                    # Shared cross-feature UI primitives (design system)
│   ├── index.ts                   # Barrel export
│   ├── AppText.tsx                # Typed Sora typography primitive
│   ├── Button.tsx                 # primary | secondary | icon | with-icon + disabled/loading
│   ├── InputField.tsx             # Controlled TextInput wrapper + leading icon, password toggle, error
│   ├── SegmentedTabs.tsx          # Generic typed horizontal pill tabs with optional icons
│   ├── CountryCodePicker.tsx      # Reusable Modal + FlatList country dial-code selector
│   └── Checkbox.tsx               # Accessible terms agreement checkbox
├── features/
│   ├── auth/                      # Self-contained Auth feature module
│   │   ├── components/
│   │   │   ├── AuthHeader.tsx     # Espresso #313131 top header + back button + rounded sheet
│   │   │   ├── OtpInput.tsx       # 4-digit OTP boxes with auto-advance, backspace, and paste
│   │   │   ├── SocialAuthButtons.tsx # Google & Apple action row
│   │   │   ├── PasswordChecklist.tsx # Live check items for password rules
│   │   │   └── index.ts
│   │   ├── context/
│   │   │   └── AuthContext.tsx    # In-memory user session (incl. role) + signIn / signOut / switchRole
│   │   ├── hooks/
│   │   │   └── useCountdown.ts    # Reusable timer hook (used by OTP resend 00:45)
│   │   ├── screens/
│   │   │   ├── OnboardingScreen.tsx
│   │   │   ├── SignInScreen.tsx
│   │   │   ├── SignUpScreen.tsx
│   │   │   ├── PhoneSignInScreen.tsx
│   │   │   ├── OtpVerificationScreen.tsx
│   │   │   ├── ForgotPasswordScreen.tsx
│   │   │   └── ResetPasswordScreen.tsx
│   │   ├── types.ts               # UserRole, UserProfile, CountryCode, AuthTab, etc.
│   │   ├── validation.ts          # Pure TS validators (email, phone, password rules, OTP, name, dev role)
│   │   └── index.ts               # Public feature barrel export (nothing imports internals directly)
│   ├── customer/
│   │   ├── screens/
│   │   │   └── CustomerHomeScreen.tsx
│   │   └── index.ts
│   ├── barista/
│   │   ├── screens/
│   │   │   └── BaristaHomeScreen.tsx
│   │   └── index.ts
│   ├── admin/
│   │   ├── screens/
│   │   │   └── AdminHomeScreen.tsx
│   │   └── index.ts
│   └── menu/
│       └── types.ts               # Untouched existing file
├── mocks/                         # Reserved for future API mock phase (empty for now)
└── theme/
    ├── colors.ts                  # Exact palette from Stitch DESIGN.md (brand + light + dark roles)
    ├── typography.ts              # Sora font family map + text variants
    ├── spacing.ts                 # 4/8px scale, radii
    ├── motion.ts                  # Timing durations, easing curves & reusable animation helpers
    ├── ThemeContext.tsx           # Provides active color tokens from useColorScheme()
    └── index.ts                   # Barrel export + useTheme() hook
```

**File separation rule (logic / view / styles):**
Every component and screen splits responsibilities into separate files:
- `<Name>.tsx` — pure presentational JSX and prop wiring.
- `<Name>.styles.ts` — `createStyles(colors)` factory returning `StyleSheet.create(...)` (no inline style objects or raw hex colors in `.tsx`).
- `use<Name>.ts` — state (`useState`), refs (`useRef`), effects (`useEffect`), animations, validation calls, and event handlers (for every screen and stateful component such as `InputField`, `OtpInput`, `SegmentedTabs`, `CountryCodePicker`). Simple stateless primitives (`AppText`, `Checkbox`, `PasswordChecklist` if pure) only need `.tsx` + `.styles.ts`.

Example screen folder pattern:
```text
src/features/auth/screens/SignIn/
├── SignInScreen.tsx         # JSX layout only
├── SignInScreen.styles.ts   # Theme-aware StyleSheet factory
└── useSignInScreen.ts       # Form state, tab state, validation & navigation handlers
```

**Feature-boundary rule:** Cross-feature imports go through each feature's public `index.ts` (e.g., `import { useAuth } from '../features/auth'`), never deep into another feature's internal folders. Truly generic design-system primitives live in `src/components/`; auth-specific reusable widgets (`AuthHeader`, `OtpInput`, `SocialAuthButtons`, `PasswordChecklist`) live in `src/features/auth/components/`.

### Animation Strategy (`src/theme/motion.ts` + reusable hooks)
Uses React Native's built-in `Animated` API with `useNativeDriver: true` for all transform/opacity animations (with JS-driven animation only where layout properties like border color cannot use the native driver) and Stitch `DESIGN.md` timing tokens (`stateChange: 120ms`, `surfaceEnter: 240ms`, `Easing.bezier(0.2, 0, 0, 1)`):
- **`Button`:** Press scale spring (`0.97` on press-in → `1` on press-out).
- **`AuthHeader`:** Overlapping form sheet slide-up + fade-in on mount (`240ms`).
- **`OnboardingScreen`:** Staggered hero headline, subtitle, and CTA entrance.
- **`SegmentedTabs`:** Smooth animated sliding pill indicator between active tabs.
- **`InputField`:** Smooth focus highlight & error message fade/slide-in.
- **`OtpInput`:** Subtle active-box scale pop & horizontal shake animation on invalid code.
- **`PasswordChecklist`:** Pop/scale micro-animation when a rule transitions from unmet to met.
- **Screen transitions:** Native stack transitions (`slide_from_right` / iOS swipe-back) via `@react-navigation/native-stack`.

The root `App.tsx` becomes a thin re-export of `src/app/App.tsx` so RN CLI's `index.js` entrypoint stays unchanged.

## 6. Design System Tokens (from Stitch `DESIGN.md`)

### Core Brand Swatches
| Token | Hex |
|---|---|
| `caramel` | `#C67C4E` |
| `cream` | `#EDD6C8` |
| `espresso` | `#313131` |
| `stone` | `#E3E3E3` |
| `latte` | `#F9F2ED` |
| `obsidian` | `#050505` |
| `muted` | `#A2A2A2` |

### Semantic Color Roles (Exact from Stitch `DESIGN.md`)
| Role | Light | Dark |
|---|---|---|
| `primary` | `#8A4C22` | `#FFB68C` |
| `onPrimary` | `#FFFFFF` | `#522300` |
| `primaryContainer` | `#A86338` | `#C97F50` |
| `onPrimaryContainer` | `#FFFBFF` | `#441B00` |
| `secondary` | `#795743` | `#EABDA4` |
| `onSecondary` | `#FFFFFF` | `#462A19` |
| `secondaryContainer` | `#FFD0B7` | `#61422F` |
| `onSecondaryContainer` | `#7A5743` | `#DBAF97` |
| `tertiary` | `#00666D` | `#7BD4DD` |
| `onTertiary` | `#FFFFFF` | `#00363A` |
| `error` | `#BA1A1A` | `#FFB4AB` |
| `onError` | `#FFFFFF` | `#690005` |
| `errorContainer` | `#FFDAD6` | `#93000A` |
| `onErrorContainer` | `#93000A` | `#FFDAD6` |
| `background` | `#FFF8F5` | `#18120F` |
| `onBackground` | `#211A17` | `#EEE0D9` |
| `surface` | `#FFF8F5` | `#18120F` |
| `surfaceContainerLowest` | `#FFFFFF` | `#130D0A` |
| `surfaceContainerLow` | `#FFF1EA` | `#211A17` |
| `surfaceContainer` | `#F9EBE5` | `#251E1A` |
| `surfaceContainerHigh` | `#F3E5DF` | `#302824` |
| `surfaceContainerHighest` | `#EEE0D9` | `#3B332F` |
| `onSurface` | `#211A17` | `#EEE0D9` |
| `surfaceVariant` | `#F5DED2` | `#53443B` |
| `onSurfaceVariant` | `#53443B` | `#D8C2B7` |
| `outline` | `#86736A` | `#A08D83` |
| `outlineVariant` | `#D8C2B7` | `#53443B` |

### Light vs Dark Mode Behavior on Auth Screens
- **`AuthHeader` top banner:** `#313131` (`espresso`) in light mode (matching Stitch) and `#130D0A` (`surfaceContainerLowest`) in dark mode, with light-content `StatusBar` on all 7 auth screens (all auth screens have dark top surfaces or hero photo).
- **Overlapping form sheet, inputs, borders, text, tabs, and Home screen:** Driven dynamically by the active semantic role palette from `useTheme()` (`useColorScheme()`).
- **`Onboarding` hero:** Full-bleed `onboarding_coffee_hero.jpg` with dark bottom scrim gradient in both modes (`roastery_onboarding_hero.jpg` is downloaded as an optional alternate asset only if needed; primary is `onboarding_coffee_hero.jpg` per `Onboarding.html`).
- **Typography (`Sora`):** `displayLg` (36/44), `displayLgMobile` (32/40), `headlineLg` (28/36), `headlineMd` (24/32), `headlineSm` (20/28), `titleLg` (18/26), `titleMd` (16/24), `bodyLg` (16/24), `bodyMd` (14/20), `bodySm` (12/18), `labelLg` (16/20), `labelMd` (14/18), `labelSm` (12/16).
  - *Builder note:* On Android/iOS, React Native selects exact static font file names (`Sora-Regular`, `Sora-Medium`, `Sora-SemiBold`, `Sora-Bold`) rather than CSS numeric `fontWeight` alone. We map variants to the explicit `fontFamily` per weight so weights render identically on both platforms.
- **Spacing:** `xs: 4`, `sm: 8`, `md: 16`, `lg: 24`, `xl: 32`, `section: 40`, `pageMargin: 24`.
- **Radii:** `sm: 8`, `md: 12`, `lg: 16`, `xl: 24`, `full: 9999`.
- **Motion:** `stateChange: 120ms ease-out`, `surfaceEnter: 240ms cubic-bezier(0.2, 0, 0, 1)` (used for press feedback, focus border highlights).

## 7. Common Components API

All components accept optional `style` / `testID` overrides where appropriate, use `useTheme()`, and include accessibility labels/roles:

- **`AppText`**: `variant` (`'displayLg' | 'displayLgMobile' | 'headlineLg' | ... | 'labelSm'`), `color` (optional theme role key or string), `align`, wraps RN `Text`.
- **`Button`**: `variant` (`'primary' | 'secondary' | 'icon' | 'withIcon'`), `label` (optional for icon variant), `leftIcon` / `rightIcon` (`ReactNode`), `disabled`, `loading` (`ActivityIndicator`), `onPress`, `accessibilityLabel`. Uses `Pressable` with pressed-state visual feedback (`120ms` feel).
- **`InputField`**: `label`, `value`, `onChangeText`, `placeholder`, `leftIcon`, `rightIcon`, `secureTextEntry` (auto-renders show/hide eye toggle when `isPassword` is true), `error` (string), `helperText`, `keyboardType`, `autoCapitalize`, `textContentType`. Tracks internal `isFocused` state to style focus border using theme tokens.
- **`SegmentedTabs<T extends string>`**: Generic component — `options: Array<{ value: T; label: string; icon?: ReactNode }>`, `value: T`, `onChange: (value: T) => void`.
- **`AuthHeader`**: Shared layout shell for the 6 form screens: deep espresso (`#313131`) top area with back button (optional), badge icon/brand mark, title, subtitle, and overlapping `24px`-rounded `surface` sheet inside `KeyboardAvoidingView` + `ScrollView` with safe area insets.
- **`OtpInput`**: `length = 4`, `value: string`, `onChange: (code: string) => void`, `error?: string`. Uses `useRef<Array<TextInput | null>>` for auto-advance on digit entry, focus previous on backspace when empty, numeric-only sanitization, and multi-digit paste handling.
- **`CountryCodePicker`**: `value: CountryCode`, `onChange: (country: CountryCode) => void`, `countries?: CountryCode[]` (defaults to `US +1`, `UK +44`, `ID +62`, `AU +61`). Renders a compact tappable dial-code button that opens a themed `Modal` + `FlatList` bottom sheet. Reused by both `SignInScreen`'s Phone tab and `PhoneSignInScreen`.
- **`Checkbox`**: `checked: boolean`, `onToggle: () => void`, `label: ReactNode`, `error?: string`.
- **`SocialAuthButtons`**: `dividerLabel` (`"Or continue with"` / `"Or sign up with"`), `onGooglePress`, `onApplePress`.
- **`PasswordChecklist`**: `rules: Array<{ id: string; label: string; passed: boolean }>`.

## 8. Screens, Navigation & Client-Side Behavior

### Navigation Graph
- **`AuthStack`** (initial route: `Onboarding`, `headerShown: false`):
  - `Onboarding` → *Get Started* navigates to `SignUp`; *Sign In* link navigates to `SignIn`.
  - `SignIn` → Tab switch (`Email` | `Phone`).
    - Email tab: email + password (with visibility toggle), *Forgot Password?* → `ForgotPassword`, *Sign In* → validates, resolves role (`resolveDevRoleFromEmail`), and sets authenticated session (transitions to the matching role navigator).
    - Phone tab: `CountryCodePicker` (defaults to `US +1`) + phone number input, *Send Verification Code* → validates then navigates to `OtpVerification` with `{ countryCode, phoneNumber, maskedPhone }`. Also includes a subtle link *"Use dedicated SMS sign-in"* → `PhoneSignIn` so the standalone screen is directly reachable before entering OTP.
    - Footer: *Sign Up* → `SignUp`. Social buttons show demo alert.
  - `SignUp` → Full name, email, phone, password (toggle), Terms checkbox. *Create Account* validates all fields and checkbox, then sets authenticated session with the entered name/email (`role: 'customer'`, transitions to `CustomerNavigator`). Footer: *Sign In* → `SignIn`. Social buttons show demo alert.
  - `PhoneSignIn` → Dedicated SMS sign-in screen using `CountryCodePicker` (`US +1`, `UK +44`, `ID +62`, `AU +61`), phone number input, *Send Verification Code* → navigates to `OtpVerification` with `{ countryCode, phoneNumber, maskedPhone }`. Link: *Use Email & Password Instead* → `SignIn`.
  - `OtpVerification` → Shows masked phone (e.g. `+1 (555) •••-5678`), 4-digit `OtpInput`, 45-second countdown (`useCountdown`) disabling resend until `00:00` (tapping *Resend Code* resets timer and shows confirmation message). *Verify & Continue* validates 4 digits and signs user in (`role: 'customer'`, transitions to `CustomerNavigator`). Link: *Change Phone Number* → navigates to `PhoneSignIn` (matching `OtpVerification.html`).
  - `ForgotPassword` → Email input, *Send Reset Link* validates email and shows inline confirmation banner with a demo button *"Continue to Reset Password"* that navigates to `ResetPassword` with `{ email }` (simulating clicking the emailed link without a backend). Link: *Sign In* → `SignIn`.
  - `ResetPassword` → New password + Confirm password (both with visibility toggles), live `PasswordChecklist` (`At least 8 characters`, `Includes a number or symbol`), confirms both passwords match. *Reset Password* validates and shows a success state / navigates back to `SignIn` (with confirmation banner or alert). Link: *Back to Sign In* → `SignIn`.
### Role-Based Routing (`RootNavigator` + `RoleGuard`)
`UserRole = 'customer' | 'barista' | 'admin'`.

Instead of hiding unauthorized screens behind `if` checks inside buttons, `RootNavigator` **only mounts the navigator stack matching `user.role`** (real production RBAC pattern):
- `user === null` → `AuthNavigator` (7 Stitch screens)
- `user.role === 'customer'` → `CustomerNavigator` (`CustomerHomeScreen`)
- `user.role === 'barista'` → `BaristaNavigator` (`BaristaHomeScreen`)
- `user.role === 'admin'` → `AdminNavigator` (`AdminHomeScreen`)

Each role placeholder screen displays the active role badge, signed-in user info, auth method used, a **dev-only role switcher** (`Customer` / `Barista` / `Admin` pills calling `switchRole(role)` — clearly marked to be removed once a real backend issues role claims), and a *Sign Out* button returning to `AuthNavigator`.

`RoleGuard` (`src/app/navigation/RoleGuard.tsx`) also exports a reusable `<RoleGuard allowedRoles={[...]} fallback={...}>` wrapper and `ROLE_CONFIG` map so future in-screen permissions reuse one source of truth.

**No-API role assignment rule (dev-only helper in `src/features/auth/validation.ts`):**
- On email Sign In: `barista@javagem.app` → `'barista'`, `admin@javagem.app` → `'admin'`, any other valid email → `'customer'`.
- On Sign Up and Phone/OTP Sign In: defaults to `'customer'`.
- Once signed in, the dev-only role switcher on each role home screen lets you test every stack in one tap.

### Validation Rules (`src/features/auth/validation.ts`)
Pure, unit-tested TypeScript functions returning `{ valid: boolean; error?: string }` or field error records:
- **Full Name:** Required, trimmed length ≥ 2.
- **Email:** Required, valid email format (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`).
- **Phone:** Required, digits length 7–15 after stripping formatting.
- **Password (Sign In):** Required, non-empty.
- **Password (Sign Up / Reset):** Required, ≥ 8 characters, includes at least one number (`0-9`) or symbol (`[^A-Za-z0-9]`).
- **Confirm Password:** Must match new password.
- **Terms Checkbox:** Must be checked on Sign Up.
- **OTP:** Exactly 4 numeric digits (any 4 digits accepted in this no-API phase, clearly labeled as client-side demo).

## 9. Learning Milestones (Build Order)

Each milestone is a **pause-and-verify checkpoint** (explain concepts → implement → run checks → wait for your "ready for next" before advancing) — unless the user asks to run straight through:

1. **Dependencies, Fonts & Assets:** Install navigation & icon packages, verify RN `0.89` SPM autolinking on iOS + Gradle on Android, copy Stitch `onboarding_coffee_hero.jpg` into `src/assets/images/`, download and link **Sora** `.ttf` fonts (`Info.plist` `UIAppFonts` + Xcode Resources + `android/app/src/main/assets/fonts/`). *(Teaches: native vs JS deps, SPM/Gradle, static assets, font linking.)*
2. **Design System (`src/theme/`):** Color tokens, Sora typography scale, spacing/radii, `motion.ts` (durations, easing curves, `Animated` helpers), `ThemeContext` + `useTheme()`. *(Teaches: `as const`, TS derived types, Context API, `useColorScheme`, `Animated` basics.)*
3. **Shared Design-System Components (`src/components/`) & Auth Components (`src/features/auth/components/`):** Split into `<Name>.tsx` + `<Name>.styles.ts` + `use<Name>.ts` (when stateful), with smooth press/slide/shake/focus animations. Shared: `AppText`, `Button`, `InputField`, `SegmentedTabs`, `CountryCodePicker`, `Checkbox`. Auth-scoped: `AuthHeader`, `OtpInput`, `SocialAuthButtons`, `PasswordChecklist`. *(Teaches: separation of concerns, feature boundaries, props & generics, `StyleSheet` factory, `Pressable`, `Modal` + `FlatList`, `Animated`, `useState`, `useRef`, `Platform`, a11y.)*
4. **Validation, Hooks & Auth Context:** `validation.ts` (including `resolveDevRoleFromEmail`) + unit tests, `useCountdown.ts`, `AuthContext.tsx` (with `UserRole` + `switchRole`). *(Teaches: pure TS functions, discriminated unions, regex, custom hooks, `useEffect` cleanup, Jest.)*
5. **Role-Based Navigation Setup:** Typed `AuthNavigator`, `CustomerNavigator`, `BaristaNavigator`, `AdminNavigator`, `RoleGuard`, `RootNavigator`, and the 3 lightweight role home screens. *(Teaches: React Navigation types, auth-gated & role-isolated stacks, RBAC guard pattern, route params.)*
6. **Screens (built incrementally):**
   - `OnboardingScreen` + `SignInScreen`
   - `SignUpScreen`
   - `PhoneSignInScreen` + `OtpVerificationScreen`
   - `ForgotPasswordScreen` + `ResetPasswordScreen`
   *(Teaches: composing screens, `KeyboardAvoidingView`, controlled forms, passing route params, live derived state.)*
7. **Verification & Polish:** TypeScript check (`tsc --noEmit`), ESLint, Jest tests, Android & iOS simulator verification + dark/light mode check.

## 10. Calls Made by Builder (Documented Defaults)

- **Icon library:** `lucide-react-native` + `react-native-svg` (clean, stroke-based icons matching the Stitch Material Symbols aesthetic, auto-linked with zero manual font copying; easy to swap later).
- **Onboarding gradient overlay:** Built with layered translucent `View` overlays or `react-native-linear-gradient` (builder picks whichever links cleanest on RN `0.89.0`; `react-native-svg` `<LinearGradient>` is already available via `react-native-svg` with **zero extra native dependency** — preferred!).
- **Country code selector:** Reusable `CountryCodePicker` component (`Modal` + `FlatList`) in `src/components/` with the 4 Stitch countries (`US +1`, `UK +44`, `ID +62`, `AU +61`), shared by both `SignInScreen`'s Phone tab and `PhoneSignInScreen` (teaches `Modal`, `FlatList`, and component reuse).
- **Sign In Phone tab vs `PhoneSignInScreen`:** `SignInScreen` keeps its inline Phone tab (matching `SignIn.html`) AND `PhoneSignInScreen` is directly reachable from both `OtpVerification`'s *"Change Phone Number"* link and a subtle *"Use dedicated SMS sign-in"* link on `SignIn`'s Phone tab.
- **Sora font acquisition:** Download static TTF weights (400, 500, 600, 700) from Google Fonts / Fontsource into `src/assets/fonts/` during Milestone 1 and register them for iOS (`Info.plist` + Xcode project) and Android (`android/app/src/main/assets/fonts/`).
- **iOS dependency manager:** Stay on the repo's existing RN `0.89` Swift Package Manager (SPM) setup unless a required package fails to support SPM.
- **Placeholder feedback for non-API actions:** Social buttons (Google/Apple) and Forgot Password link flow show clean inline/alert feedback rather than pretending a real backend call happened.

## 11. What's Left to the Builder

- Resolve exact semver versions of `@react-navigation/native`, `@react-navigation/native-stack`, `react-native-screens`, `react-native-svg`, and `lucide-react-native` compatible with RN `0.89.0` + React `19.3.0`.
- Exact pixel fine-tuning of header heights, image aspect ratios, and keyboard vertical offsets across small and large iOS/Android viewports.
- Structuring individual teaching notes inline when each milestone is executed.
- Adding Jest test cases for `validation.ts`, `useCountdown`, and key component interactions (`InputField`, `OtpInput`, `Button`).
