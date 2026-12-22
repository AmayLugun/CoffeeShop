# JavaGem Coffee Auth Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the production-ready JavaGem Coffee Auth flow (7 Stitch screens + RBAC role stacks for `customer`, `barista`, `admin`) in bare React Native CLI with separated view/style/logic files, bundled Sora fonts, vector icons, and smooth 60fps `Animated` transitions — taught milestone-by-milestone.

**Architecture:** Strict feature-based layout (`src/features/<feature>/` with public `index.ts` barrels) plus shared design-system primitives in `src/components/` and exact Stitch light/dark tokens in `src/theme/`. Every screen and stateful component splits into `<Name>.tsx` (JSX), `<Name>.styles.ts` (`createStyles(colors)` factory), and `use<Name>.ts` (hooks/handlers). `RootNavigator` mounts only the navigator stack matching `user?.role` (`AuthNavigator` when signed out; `CustomerNavigator`, `BaristaNavigator`, or `AdminNavigator` when signed in).

**Tech Stack:** Bare React Native CLI `0.89.0` (iOS SPM + Android Gradle), React `19.3.0`, TypeScript `6.0.3`, `@react-navigation/native`, `@react-navigation/native-stack`, `react-native-screens`, `react-native-safe-area-context` (`^5.5.2`), `react-native-svg`, `lucide-react-native`, built-in `Animated` API, Jest (`@react-native/jest-preset`).

**Spec:** [docs/superpowers/specs/2026-12-22-auth-flow-design.md](../specs/2026-12-22-auth-flow-design.md)

## Global Constraints

- **No Expo:** Pure bare React Native CLI `0.89.0` — never add `expo-*` packages (`expo-font`, `expo-linear-gradient`, `expo-router`, etc.).
- **iOS dependency manager:** Repo uses RN `0.89` **Swift Package Manager (SPM)** (`ios/ReactNativeSPM/ReactNativeSPM.xcconfig`, `ios/CoffeeShop.xcodeproj/.spm-injected.json`) — do not assume CocoaPods (`pod install`).
- **No backend API:** Client-side state, validation, and in-memory `AuthContext` only (no `fetch`, Axios, AsyncStorage, or Python server yet).
- **No heavy abstractions:** Do not add `react-hook-form`, `zod`, `zustand`, `nativewind`, or `react-native-reanimated`.
- **Feature-boundary rule:** Cross-feature imports go strictly through each feature's public `index.ts`, never deep into internal folders.
- **File separation rule:** Components/screens split into `<Name>.tsx`, `<Name>.styles.ts`, and `use<Name>.ts` (for screens and stateful components). No raw hex colors or inline style objects inside `.tsx` when theme tokens apply.
- **Untouched existing file:** Leave `src/features/menu/types.ts` untouched.
- **Stitch source of truth:** Project `projects/642616950820365313` (`DESIGN.md`, 4 component specs, 7 screens, `images/onboarding_coffee_hero.jpg`).
- **Git branch:** Stay on `dev`. Pause after each learning milestone for walkthrough/verification before starting the next.

## Review Focus

1. **Multi-digit paste & rapid backspace in `OtpInput`:** Pasting `"4829"` or `"48-29"` into any box must strip non-digits, fill up to 4 boxes starting from index 0 (or focused box), and move focus to the last filled box; pressing Backspace on an empty box must focus and clear the previous box without going out of bounds. *(Pinned in Task 4)*
2. **Phone masking edge cases in `formatMaskedPhone`:** Short or unformatted inputs (e.g., `"5551234"` vs `"+1 (555) 234-5678"` vs `"2345678"`) must not return `undefined`, duplicated dial codes, or crash on slicing. *(Pinned in Task 5)*
3. **Timer leak & double-tap reset in `useCountdown`:** Unmounting `OtpVerificationScreen` mid-countdown must clear the active interval, and calling `restart()` while at `0` or mid-countdown must reset cleanly without stacking multiple intervals. *(Pinned in Task 5)*
4. **Cross-role isolation & dev email normalization:** `"  ADMIN@JavaGem.app "` (mixed case + whitespace) must resolve to `'admin'` in `resolveDevRoleFromEmail`, and `RootNavigator` must unmount `AuthNavigator` when signed in (and unmount the previous role stack immediately on `switchRole` or `signOut`). *(Pinned in Tasks 5 & 6)*
5. **Password rule boundary & form whitespace:** Leading/trailing spaces on email must be trimmed before validation, whitespace-only passwords/names must fail validation, and `"abcdefgh"` (8 chars, no number/symbol) vs `"abc1234"` (7 chars, has number) must flip only the matching rule in `PasswordChecklist`. *(Pinned in Tasks 5 & 10)*

---

### Task 1: Native Dependencies, Sora Fonts & Stitch Hero Asset *(Milestone 1)*

**Files:**
- Modify: `package.json` (via `npm install`)
- Create: `src/assets/images/onboarding_coffee_hero.jpg`
- Create: `src/assets/fonts/Sora-Regular.ttf`
- Create: `src/assets/fonts/Sora-Medium.ttf`
- Create: `src/assets/fonts/Sora-SemiBold.ttf`
- Create: `src/assets/fonts/Sora-Bold.ttf`
- Create: `android/app/src/main/assets/fonts/Sora-*.ttf` (copies of the 4 TTFs)
- Modify: `ios/CoffeeShop/Info.plist` (add `UIAppFonts` array with the 4 Sora filenames)
- Modify: `ios/CoffeeShop.xcodeproj/project.pbxproj` (add the 4 TTFs to Copy Bundle Resources phase)
- Modify: `src/assets/images/index.ts` (typed image export helper)

**Interfaces:**
- Produces: Installed packages (`@react-navigation/native`, `@react-navigation/native-stack`, `react-native-screens`, `react-native-svg`, `lucide-react-native`), registered font family names `'Sora-Regular'`, `'Sora-Medium'`, `'Sora-SemiBold'`, `'Sora-Bold'`, and `onboardingCoffeeHero` image export from `src/assets/images/index.ts`.

- [ ] **Step 1: Install navigation and icon packages compatible with RN `0.89.0` + React `19.3.0`**

Run: `npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-svg lucide-react-native`
Expected: Exit code 0, zero incompatible peer dependency blockers (stop and report if React `19.3.0` triggers a peer conflict rather than forcing blindly).

- [ ] **Step 2: Fetch `images/onboarding_coffee_hero.jpg` from Stitch `projects/642616950820365313` into `src/assets/images/onboarding_coffee_hero.jpg`**

Decode base64 from Stitch `file_get` into `src/assets/images/onboarding_coffee_hero.jpg` and create `src/assets/images/index.ts` exporting `onboardingCoffeeHero = require('./onboarding_coffee_hero.jpg')`. Verify non-empty JPEG header via `file src/assets/images/onboarding_coffee_hero.jpg`.

- [ ] **Step 3: Download static Sora TTF weights (400, 500, 600, 700) into `src/assets/fonts/`**

Verify all 4 files (`Sora-Regular.ttf`, `Sora-Medium.ttf`, `Sora-SemiBold.ttf`, `Sora-Bold.ttf`) are valid TrueType fonts using `file src/assets/fonts/Sora-*.ttf`. Copy all 4 into `android/app/src/main/assets/fonts/`.

- [ ] **Step 4: Register Sora TTFs in `ios/CoffeeShop/Info.plist` (`UIAppFonts`) and Xcode Copy Bundle Resources**

Check font PostScript names match filenames (`Sora-Regular`, `Sora-Medium`, `Sora-SemiBold`, `Sora-Bold`). Note exact filenames in `src/theme/typography.ts` later.

- [ ] **Step 5: Verify RN `0.89` SPM autolinking compatibility**

Run RN SPM sync/check (inspect `ios/ReactNativeSPM/` and CLI output) to confirm `react-native-screens`, `react-native-safe-area-context`, and `react-native-svg` resolve cleanly under SPM. Report immediately if any package fails SPM so we decide whether to adjust versions or switch strategy.

- [ ] **Step 6: Commit Milestone 1**

```bash
git add package.json package-lock.json src/assets ios android
git commit -m "chore: add navigation, svg icons, Sora fonts, and Stitch hero asset"
```

*(Pause-and-verify teaching checkpoint: explain native vs JS deps, RN 0.89 SPM vs CocoaPods, Android assets/fonts, and static image imports.)*

---

### Task 2: Design System Tokens, Motion Helpers & ThemeContext *(Milestone 2)*

**Files:**
- Create: `src/theme/colors.ts`
- Create: `src/theme/typography.ts`
- Create: `src/theme/spacing.ts`
- Create: `src/theme/motion.ts`
- Create: `src/theme/ThemeContext.tsx`
- Create: `src/theme/index.ts`
- Test: `__tests__/theme/theme.test.ts`

**Interfaces:**
- Produces:
  - `brandColors` (`caramel: '#C67C4E'`, `cream: '#EDD6C8'`, `espresso: '#313131'`, `stone: '#E3E3E3'`, `latte: '#F9F2ED'`, `obsidian: '#050505'`, `muted: '#A2A2A2'`)
  - `lightColors`, `darkColors`, `type ThemeColors`, `type ColorScheme = 'light' | 'dark'`
  - `fontFamilies` (`regular: 'Sora-Regular'`, `medium: 'Sora-Medium'`, `semiBold: 'Sora-SemiBold'`, `bold: 'Sora-Bold'`)
  - `typography` (13 Stitch variants: `displayLg`, `displayLgMobile`, `headlineLg`, `headlineMd`, `headlineSm`, `titleLg`, `titleMd`, `bodyLg`, `bodyMd`, `bodySm`, `labelLg`, `labelMd`, `labelSm`) and `type TypographyVariant`
  - `spacing` (`xs: 4`, `sm: 8`, `md: 16`, `lg: 24`, `xl: 32`, `section: 40`, `pageMargin: 24`)
  - `radii` (`sm: 8`, `md: 12`, `lg: 16`, `xl: 24`, `full: 9999`)
  - `motion` (`stateChangeMs: 120`, `surfaceEnterMs: 240`, `surfaceEasing: Easing.bezier(0.2, 0, 0, 1)`, `stateEasing: Easing.out(Easing.ease)`) + `triggerShake(anim: Animated.Value): void`
  - `ThemeProvider`, `useTheme(): { colors: ThemeColors; isDark: boolean; scheme: ColorScheme }`

- [ ] **Step 1: Write the failing test in `__tests__/theme/theme.test.ts`**

Assert:
- `Object.keys(lightColors).sort()` equals `Object.keys(darkColors).sort()`
- Exact Stitch values: `brandColors.caramel === '#C67C4E'`, `lightColors.background === '#FFF8F5'`, `darkColors.background === '#18120F'`, `lightColors.headerSurface === '#313131'`, `darkColors.headerSurface === '#130D0A'`
- All 13 `typography` keys map to one of the 4 `Sora-*` `fontFamily` strings (no bare numeric `fontWeight` needed)
- `motion.stateChangeMs === 120` and `motion.surfaceEnterMs === 240`

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest __tests__/theme/theme.test.ts`
Expected: FAIL — cannot resolve `../../src/theme`.

- [ ] **Step 3: Implement `colors.ts`, `typography.ts`, `spacing.ts`, `motion.ts`, `ThemeContext.tsx`, and `index.ts`**

Include `headerSurface` (`'#313131'` light / `'#130D0A'` dark) and `onHeaderSurface` (`'#FFFFFF'` light / `'#EEE0D9'` dark) directly inside `lightColors`/`darkColors` alongside all 28 Stitch `DESIGN.md` semantic roles so `AuthHeader` uses theme tokens without mode checks inside JSX.

- [ ] **Step 4: Run test and TypeScript check**

Run: `npx jest __tests__/theme/theme.test.ts && npx tsc --noEmit`
Expected: PASS and 0 TS errors.

- [ ] **Step 5: Commit Milestone 2**

```bash
git add src/theme __tests__/theme
git commit -m "feat(theme): add JavaGem design tokens, motion helpers, and ThemeContext"
```

*(Pause-and-verify teaching checkpoint: explain `as const`, `keyof typeof`, React Context, `useColorScheme()`, and native font family mapping vs CSS `fontWeight`.)*

---

### Task 3: Shared Design-System Primitives (`src/components/`) *(Milestone 3a)*

**Files:**
- Create: `src/components/AppText/AppText.tsx`, `src/components/AppText/AppText.styles.ts`
- Create: `src/components/Button/Button.tsx`, `src/components/Button/Button.styles.ts`, `src/components/Button/useButton.ts`
- Create: `src/components/InputField/InputField.tsx`, `src/components/InputField/InputField.styles.ts`, `src/components/InputField/useInputField.ts`
- Create: `src/components/SegmentedTabs/SegmentedTabs.tsx`, `src/components/SegmentedTabs/SegmentedTabs.styles.ts`, `src/components/SegmentedTabs/useSegmentedTabs.ts`
- Create: `src/components/CountryCodePicker/CountryCodePicker.tsx`, `src/components/CountryCodePicker/CountryCodePicker.styles.ts`, `src/components/CountryCodePicker/useCountryCodePicker.ts`
- Create: `src/components/Checkbox/Checkbox.tsx`, `src/components/Checkbox/Checkbox.styles.ts`
- Create: `src/components/index.ts`
- Test: `__tests__/components/sharedComponents.test.tsx`

**Interfaces:**
- Consumes: `useTheme`, `typography`, `TypographyVariant`, `ThemeColors`, `spacing`, `radii`, `motion` from `src/theme`.
- Produces:
  - `AppText({ variant?, color?, align?, style?, children, ...TextProps })`
  - `Button({ variant: 'primary' | 'secondary' | 'icon' | 'withIcon', label?, leftIcon?, rightIcon?, disabled?, loading?, onPress, accessibilityLabel?, style?, testID? })`
  - `InputField({ label?, value, onChangeText, placeholder?, leftIcon?, rightIcon?, isPassword?, error?, helperText?, keyboardType?, autoCapitalize?, textContentType?, returnKeyType?, onSubmitEditing?, testID? })`
  - `SegmentedTabs<T extends string>({ options: Array<{ value: T; label: string; icon?: ReactNode }>, value: T, onChange: (v: T) => void, testID? })`
  - `CountryCodePicker({ value: CountryOption, onChange: (c: CountryOption) => void, countries?: CountryOption[], testID? })` (exports `CountryOption = { code: string; dialCode: string; label: string; flag: string }`, default 4 Stitch countries: `US +1`, `UK +44`, `ID +62`, `AU +61`)
  - `Checkbox({ checked: boolean, onToggle: () => void, label: ReactNode, error?: string, testID? })`

- [ ] **Step 1: Write failing tests in `__tests__/components/sharedComponents.test.tsx`**

Test:
- `Button` invokes `onPress` when enabled, ignores press when `disabled` or `loading`, and renders `ActivityIndicator` when `loading` is true.
- `InputField` toggles `secureTextEntry` when `isPassword` eye button is pressed, and renders `error` text when provided.
- `SegmentedTabs` renders all option labels and calls `onChange('phone')` when the Phone tab is pressed.
- `CountryCodePicker` displays current dial code (`+1`), opens modal listing `US +1`, `UK +44`, `ID +62`, `AU +61`, and invokes `onChange` when `UK +44` is selected.
- `Checkbox` invokes `onToggle` on press and reflects `accessibilityState.checked`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest __tests__/components/sharedComponents.test.tsx`
Expected: FAIL — missing component modules.

- [ ] **Step 3: Implement all 6 primitives using strict `.tsx` + `.styles.ts` + `use<Name>.ts` separation**

Include smooth native-driver animations:
- `useButton`: `Animated.spring` scale `0.97` on press-in → `1` on press-out.
- `useInputField`: `isFocused` border highlight + `Animated.timing` fade-in when `error` appears.
- `useSegmentedTabs`: measures container width via `onLayout` and slides active pill indicator via `Animated.spring` (`useNativeDriver: true`).
- `CountryCodePicker`: themed `Modal` + `FlatList` bottom sheet with backdrop tap-to-close.

- [ ] **Step 4: Run tests and TypeScript check**

Run: `npx jest __tests__/components/sharedComponents.test.tsx && npx tsc --noEmit`
Expected: PASS and 0 TS errors.

- [ ] **Step 5: Commit Milestone 3a**

```bash
git add src/components __tests__/components/sharedComponents.test.tsx
git commit -m "feat(components): add shared theme-aware UI primitives with animations"
```

---

### Task 4: Auth-Scoped Components (`src/features/auth/components/`) *(Milestone 3b)*

**Files:**
- Create: `src/features/auth/components/AuthHeader/AuthHeader.tsx`, `AuthHeader.styles.ts`, `useAuthHeader.ts`
- Create: `src/features/auth/components/OtpInput/OtpInput.tsx`, `OtpInput.styles.ts`, `useOtpInput.ts`
- Create: `src/features/auth/components/SocialAuthButtons/SocialAuthButtons.tsx`, `SocialAuthButtons.styles.ts`
- Create: `src/features/auth/components/PasswordChecklist/PasswordChecklist.tsx`, `PasswordChecklist.styles.ts`, `usePasswordChecklist.ts`
- Create: `src/features/auth/components/index.ts`
- Test: `__tests__/features/auth/authComponents.test.tsx`

**Interfaces:**
- Consumes: `AppText`, `Button` from `src/components`; `useTheme`, `motion`, `triggerShake` from `src/theme`; `lucide-react-native` icons.
- Produces:
  - `AuthHeader({ title, subtitle, badgeIcon?, badgeLabel?, showBackButton?, onBackPress?, children })` — wraps overlapping `24px` sheet inside `KeyboardAvoidingView` (`behavior={Platform.OS === 'ios' ? 'padding' : undefined}`) + `ScrollView` (`keyboardShouldPersistTaps="handled"`) + safe area top/bottom insets. Sheet slides up + fades in (`240ms`, `surfaceEasing`).
  - `OtpInput({ length?: number /* default 4 */, value: string, onChange: (code: string) => void, error?: string, shakeTrigger?: number, testID? })` — numeric-only sanitize, auto-advance, backspace focuses previous when empty, multi-digit paste handling, subtle active-box scale pop, shakes horizontally whenever `error` appears or `shakeTrigger` increments.
  - `SocialAuthButtons({ dividerLabel: string, onGooglePress: () => void, onApplePress: () => void })`
  - `PasswordChecklist({ rules: Array<{ id: string; label: string; passed: boolean }> })` — animated scale pop when a rule flips `false → true`.

- [ ] **Step 1: Write failing tests in `__tests__/features/auth/authComponents.test.tsx`**

Pin Review Focus #1:
- Typing `"5"` into box 0 calls `onChange("5")` and advances focus.
- Pasting `"4829"` or `"48-29"` into box 0 strips non-digits and calls `onChange("4829")`.
- Backspace on empty box 2 moves focus to box 1 without throwing on box 0.
- `PasswordChecklist` renders all rule labels and reflects passed/unmet accessibility state.
- `SocialAuthButtons` invokes `onGooglePress` and `onApplePress`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest __tests__/features/auth/authComponents.test.tsx`
Expected: FAIL — missing auth component modules.

- [ ] **Step 3: Implement all 4 auth components with separate `.tsx`, `.styles.ts`, and `use<Name>.ts` files**

Use `useRef<Array<TextInput | null>>([])` in `useOtpInput.ts`.

- [ ] **Step 4: Run tests and TypeScript check**

Run: `npx jest __tests__/features/auth/authComponents.test.tsx && npx tsc --noEmit`
Expected: PASS and 0 TS errors.

- [ ] **Step 5: Commit Milestone 3b**

```bash
git add src/features/auth/components __tests__/features/auth/authComponents.test.tsx
git commit -m "feat(auth): add AuthHeader, OtpInput, SocialAuthButtons, and PasswordChecklist"
```

*(Pause-and-verify teaching checkpoint for Milestone 3: explain feature-scoped vs shared components, `.tsx`/`.styles.ts`/`use*.ts` separation, generics, `useRef`, `KeyboardAvoidingView`, `Modal`/`FlatList`, and `Animated` native driver.)*

---

### Task 5: Auth Types, Validation, Countdown Hook & AuthContext *(Milestone 4)*

**Files:**
- Create: `src/features/auth/types.ts`
- Create: `src/features/auth/validation.ts`
- Create: `src/features/auth/hooks/useCountdown.ts`
- Create: `src/features/auth/context/AuthContext.tsx`
- Test: `__tests__/features/auth/validation.test.ts`
- Test: `__tests__/features/auth/useCountdown.test.ts`

**Interfaces:**
- Produces:
  - `UserRole = 'customer' | 'barista' | 'admin'`
  - `AuthMethod = 'email' | 'phone'`
  - `AuthTab = 'email' | 'phone'`
  - `UserProfile = { id: string; fullName: string; email?: string; phone?: string; role: UserRole; authMethod: AuthMethod }`
  - `ValidationResult = { valid: boolean; error?: string }`
  - `PasswordRule = { id: string; label: string; passed: boolean }`
  - `validateFullName(value: string): ValidationResult`
  - `validateEmail(value: string): ValidationResult`
  - `validatePhone(value: string): ValidationResult`
  - `validateSignInPassword(value: string): ValidationResult`
  - `validateNewPassword(value: string): ValidationResult`
  - `validateConfirmPassword(password: string, confirm: string): ValidationResult`
  - `validateOtp(code: string, length?: number): ValidationResult`
  - `getPasswordRules(password: string): PasswordRule[]` (`At least 8 characters`, `Includes a number or symbol`)
  - `formatMaskedPhone(dialCode: string, phoneNumber: string): string`
  - `resolveDevRoleFromEmail(email: string): UserRole` (`barista@javagem.app` → `'barista'`, `admin@javagem.app` → `'admin'`, else `'customer'`, trimmed + lowercased)
  - `useCountdown(initialSeconds: number): { secondsLeft: number; formatted: string; isFinished: boolean; restart: () => void }`
  - `AuthProvider`, `useAuth(): { user: UserProfile | null; signInWithEmail: (email: string) => void; signUp: (input: { fullName: string; email: string; phone: string }) => void; signInWithOtp: (phone: string) => void; switchRole: (role: UserRole) => void; signOut: () => void }`

- [ ] **Step 1: Write failing unit tests for validation and countdown**

Pin Review Focus #2, #3, #4, #5:
- `validateEmail("  Claire@Example.com ")` passes; `"bad-email"` and `""` fail.
- `validateFullName("   ")` fails; `"Cl"` passes.
- `validateSignInPassword("   ")` fails; `"x"` passes.
- `getPasswordRules("abcdefgh")` → `[true, false]`; `getPasswordRules("abc1234")` → `[false, true]`; `getPasswordRules("coffee!9")` → `[true, true]`.
- `validateConfirmPassword("coffee!9", "coffee!8")` fails; matching passes.
- `formatMaskedPhone("+1", "(555) 234-5678")` → `"+1 (555) •••-5678"`; `formatMaskedPhone("+1", "5551234")` returns safe masked string without `undefined`; `formatMaskedPhone("+44", "+44 7700 900123")` does not duplicate `"+44"`.
- `resolveDevRoleFromEmail("  ADMIN@JavaGem.app ")` → `'admin'`; `"barista@javagem.app"` → `'barista'`; `"claire@example.com"` → `'customer'`.
- `useCountdown(45)` formats `"00:45"`, decrements with fake timers to `"00:00"` (`isFinished: true`), `restart()` resets cleanly without double-ticking, and unmount calls `clearInterval`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx jest __tests__/features/auth/validation.test.ts __tests__/features/auth/useCountdown.test.ts`
Expected: FAIL — modules do not exist.

- [ ] **Step 3: Implement `types.ts`, `validation.ts`, `useCountdown.ts`, and `AuthContext.tsx`**

Note: `CountryOption` from `src/components` is re-exported cleanly as `CountryCode` in `src/features/auth/types.ts` (avoid circular imports).

- [ ] **Step 4: Run tests and TypeScript check**

Run: `npx jest __tests__/features/auth/validation.test.ts __tests__/features/auth/useCountdown.test.ts && npx tsc --noEmit`
Expected: PASS and 0 TS errors.

- [ ] **Step 5: Commit Milestone 4**

```bash
git add src/features/auth/types.ts src/features/auth/validation.ts src/features/auth/hooks src/features/auth/context __tests__/features/auth/validation.test.ts __tests__/features/auth/useCountdown.test.ts
git commit -m "feat(auth): add types, validation, countdown hook, and AuthContext"
```

*(Pause-and-verify teaching checkpoint: explain pure functions, regex, custom hooks, `useEffect` cleanup, Context + custom consumer guard error, and unit testing with Jest fake timers.)*

---

### Task 6: Role-Based Navigation & Placeholder Role Home Screens *(Milestone 5)*

**Files:**
- Create: `src/app/navigation/types.ts`
- Create: `src/app/navigation/RoleGuard.tsx`
- Create: `src/app/navigation/AuthNavigator.tsx`
- Create: `src/app/navigation/CustomerNavigator.tsx`
- Create: `src/app/navigation/BaristaNavigator.tsx`
- Create: `src/app/navigation/AdminNavigator.tsx`
- Create: `src/app/navigation/RootNavigator.tsx`
- Create: `src/features/customer/screens/CustomerHome/CustomerHomeScreen.tsx`, `CustomerHomeScreen.styles.ts`, `useCustomerHomeScreen.ts`, `src/features/customer/index.ts`
- Create: `src/features/barista/screens/BaristaHome/BaristaHomeScreen.tsx`, `BaristaHomeScreen.styles.ts`, `useBaristaHomeScreen.ts`, `src/features/barista/index.ts`
- Create: `src/features/admin/screens/AdminHome/AdminHomeScreen.tsx`, `AdminHomeScreen.styles.ts`, `useAdminHomeScreen.ts`, `src/features/admin/index.ts`
- Create: `src/app/App.tsx`
- Modify: `App.tsx` (thin re-export of `./src/app/App`)
- Test: `__tests__/app/roleRouting.test.tsx`

*(Note: Task 6 uses temporary placeholder exports inside `AuthNavigator` only if needed until Tasks 7–10 create all 7 screens — even cleaner: create minimal typed stub screens or build `AuthNavigator` referencing the screen barrel once Tasks 7–10 are complete; actually, putting clean stub screen files is wasteful churn — instead, keep `AuthNavigator` wired cleanly with a temporary single placeholder `AuthPlaceholder` OR run Tasks 7–10 right after `types.ts`, `RoleGuard`, role stacks, and role home screens. Best zero-churn option: build `types.ts`, `RoleGuard`, 3 role features, 3 role navigators, and `RootNavigator` with an optional `authNavigator` test prop or finish `AuthNavigator` once Tasks 7–10 land in Milestone 6!)*

Actually, let's check: Task 6 can mount a clean `AuthNavigator` pointing at all 7 screen modules right after Task 10, OR use a single `AuthPlaceholder` screen until Milestone 6 replaces it. Replacing one line in `AuthNavigator` is super clean and gives us a **working, runnable app at the end of Milestone 5** so the learner can actually see `CustomerNavigator` / `BaristaNavigator` / `AdminNavigator` and `switchRole` working on the simulator before building all 7 screens!

**Interfaces:**
- Produces:
  - `AuthStackParamList = { Onboarding: undefined; SignIn: { resetSuccess?: boolean } | undefined; SignUp: undefined; PhoneSignIn: undefined; OtpVerification: { countryCode: CountryCode; phoneNumber: string; maskedPhone: string }; ForgotPassword: undefined; ResetPassword: { email: string } }`
  - `CustomerStackParamList = { CustomerHome: undefined }`
  - `BaristaStackParamList = { BaristaHome: undefined }`
  - `AdminStackParamList = { AdminHome: undefined }`
  - `ROLE_CONFIG: Record<UserRole, { label: string; description: string }>`
  - `RoleGuard({ allowedRoles: UserRole[], fallback?: ReactNode, children: ReactNode })`
  - `CustomerHomeScreen`, `BaristaHomeScreen`, `AdminHomeScreen` (each shows active role badge, signed-in user info, auth method, **dev-only role switcher** calling `switchRole`, and Sign Out button)

- [ ] **Step 1: Write failing tests in `__tests__/app/roleRouting.test.tsx`**

Pin Review Focus #4:
- When `user === null`, `RootNavigator` renders only `AuthNavigator` (none of Customer/Barista/Admin screens are mounted).
- When `user.role === 'customer'`, only `CustomerHomeScreen` is mounted.
- When `switchRole('barista')` is invoked, `CustomerHomeScreen` unmounts and `BaristaHomeScreen` mounts.
- When `switchRole('admin')` is invoked, `AdminHomeScreen` mounts.
- `<RoleGuard allowedRoles={['admin']} fallback={<Text>Denied</Text>}>` renders fallback for `'customer'` and children for `'admin'`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest __tests__/app/roleRouting.test.tsx`
Expected: FAIL — missing navigation modules.

- [ ] **Step 3: Implement navigation types, `RoleGuard`, 3 role features (`customer`, `barista`, `admin`), 4 navigators, `RootNavigator`, `src/app/App.tsx`, and root `App.tsx`**

Use `screenOptions={{ headerShown: false, animation: 'slide_from_right' }}` on native stacks. Also include a temporary clean `src/features/auth/index.ts` stub only if needed so Milestone 5 runs cleanly on simulator (replaced in Task 10).

- [ ] **Step 4: Run tests and TypeScript check**

Run: `npx jest __tests__/app/roleRouting.test.tsx && npx tsc --noEmit`
Expected: PASS and 0 TS errors.

- [ ] **Step 5: Commit Milestone 5**

```bash
git add App.tsx src/app src/features/customer src/features/barista src/features/admin __tests__/app/roleRouting.test.tsx
git commit -m "feat(navigation): add role-based stacks, RoleGuard, and role home screens"
```

*(Pause-and-verify teaching checkpoint: explain React Navigation native-stack typing, auth-gated & role-isolated trees, RBAC `RoleGuard`, and why unauthorized screens shouldn't even mount.)*

---

### Task 7: OnboardingScreen & SignInScreen *(Milestone 6a)*

**Files:**
- Create: `src/features/auth/screens/Onboarding/OnboardingScreen.tsx`, `OnboardingScreen.styles.ts`, `useOnboardingScreen.ts`
- Create: `src/features/auth/screens/SignIn/SignInScreen.tsx`, `SignInScreen.styles.ts`, `useSignInScreen.ts`
- Modify: `src/features/auth/index.ts` & `src/app/navigation/AuthNavigator.tsx` (wire `Onboarding` and `SignIn` routes)
- Test: `__tests__/features/auth/signInScreen.test.tsx`

**Interfaces:**
- Consumes: `onboardingCoffeeHero` from `src/assets/images`; `AppText`, `Button`, `InputField`, `SegmentedTabs`, `CountryCodePicker` from `src/components`; `AuthHeader`, `SocialAuthButtons` from `src/features/auth/components`; `useAuth` from `src/features/auth/context/AuthContext`; validators & `resolveDevRoleFromEmail` from `src/features/auth/validation`.

- [ ] **Step 1: Write failing tests in `__tests__/features/auth/signInScreen.test.tsx`**

Test:
- Switching `SegmentedTabs` from `Email` to `Phone` swaps email/password fields for `CountryCodePicker` + phone input + `"Send Verification Code"` button.
- Submitting empty email/password shows inline error messages and does not call `signInWithEmail`.
- Submitting `"barista@javagem.app"` + `"secret"` calls `signInWithEmail` with resolved role `'barista'`.
- Submitting `"admin@javagem.app"` + `"secret"` calls `signInWithEmail` with resolved role `'admin'`.
- Tapping `"Use dedicated SMS sign-in"` navigates to `'PhoneSignIn'`.
- Tapping `"Forgot Password?"` navigates to `'ForgotPassword'`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest __tests__/features/auth/signInScreen.test.tsx`
Expected: FAIL — missing `SignInScreen`.

- [ ] **Step 3: Implement `Onboarding` and `SignIn` (each split into `.tsx`, `.styles.ts`, `use<Name>.ts`)**

Match Stitch copy verbatim:
- `Onboarding`: badge `"JavaGem Single Origin"`, title `"Fall in Love with Coffee in Blissful Delight!"`, subtitle `"Welcome to our cozy coffee corner, where every cup is a delightful moment for you."`, CTA `"Get Started"` → `SignUp`, footer `"Already have an account? Sign In"` → `SignIn`. Full-bleed hero with `react-native-svg` `<LinearGradient>` dark bottom scrim and staggered fade/slide-up entrance.
- `SignIn`: header `"Welcome Back"` / `"Sign in to reorder your favorite brew and earn rewards."`, `SegmentedTabs` (`Email` | `Phone`), email tab with password toggle + `"Forgot Password?"` + `"Sign In"`, phone tab with `CountryCodePicker` + `"Send Verification Code"` + `"Use dedicated SMS sign-in"`, `SocialAuthButtons` (`"Or continue with"` → `Alert.alert` demo notice), footer `"Don't have an account? Sign Up"`. Shows inline confirmation banner if `route.params?.resetSuccess` is true.

- [ ] **Step 4: Run tests and TypeScript check**

Run: `npx jest __tests__/features/auth/signInScreen.test.tsx && npx tsc --noEmit`
Expected: PASS and 0 TS errors.

- [ ] **Step 5: Commit Milestone 6a**

```bash
git add src/features/auth/screens/Onboarding src/features/auth/screens/SignIn src/features/auth/index.ts src/app/navigation/AuthNavigator.tsx __tests__/features/auth/signInScreen.test.tsx
git commit -m "feat(auth): implement Onboarding and SignIn screens"
```

---

### Task 8: SignUpScreen *(Milestone 6b)*

**Files:**
- Create: `src/features/auth/screens/SignUp/SignUpScreen.tsx`, `SignUpScreen.styles.ts`, `useSignUpScreen.ts`
- Modify: `src/features/auth/index.ts` & `src/app/navigation/AuthNavigator.tsx` (wire `SignUp` route)
- Test: `__tests__/features/auth/signUpScreen.test.tsx`

- [ ] **Step 1: Write failing tests in `__tests__/features/auth/signUpScreen.test.tsx`**

Test:
- Submitting with unchecked Terms checkbox displays terms error and blocks `signUp`.
- Submitting password `"abcdefg"` (too short, no number/symbol) displays password error.
- Valid submission with checked Terms calls `signUp({ fullName, email, phone })`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest __tests__/features/auth/signUpScreen.test.tsx`
Expected: FAIL — missing `SignUpScreen`.

- [ ] **Step 3: Implement `SignUpScreen`, `SignUpScreen.styles.ts`, `useSignUpScreen.ts`**

Match Stitch copy: `"Create Account"` / `"Join JavaGem for faster pickup orders and member perks."`, fields: Full Name, Email Address, Phone Number, Password (toggle), Terms `Checkbox`, `"Create Account"` button, `SocialAuthButtons` (`"Or sign up with"`), footer `"Already have an account? Sign In"`.

- [ ] **Step 4: Run tests and TypeScript check**

Run: `npx jest __tests__/features/auth/signUpScreen.test.tsx && npx tsc --noEmit`
Expected: PASS and 0 TS errors.

- [ ] **Step 5: Commit Milestone 6b**

```bash
git add src/features/auth/screens/SignUp src/features/auth/index.ts src/app/navigation/AuthNavigator.tsx __tests__/features/auth/signUpScreen.test.tsx
git commit -m "feat(auth): implement SignUp screen"
```

---

### Task 9: PhoneSignInScreen & OtpVerificationScreen *(Milestone 6c)*

**Files:**
- Create: `src/features/auth/screens/PhoneSignIn/PhoneSignInScreen.tsx`, `PhoneSignInScreen.styles.ts`, `usePhoneSignInScreen.ts`
- Create: `src/features/auth/screens/OtpVerification/OtpVerificationScreen.tsx`, `OtpVerificationScreen.styles.ts`, `useOtpVerificationScreen.ts`
- Modify: `src/features/auth/index.ts` & `src/app/navigation/AuthNavigator.tsx` (wire both routes)
- Test: `__tests__/features/auth/phoneOtpScreens.test.tsx`

- [ ] **Step 1: Write failing tests in `__tests__/features/auth/phoneOtpScreens.test.tsx`**

Test:
- `PhoneSignInScreen`: invalid phone shows error; valid phone navigates to `'OtpVerification'` with `{ countryCode, phoneNumber, maskedPhone }`.
- `OtpVerificationScreen`: renders masked phone, resend button starts disabled showing `"Resend in 00:45"`, advances fake timers to enable `"Resend Code"`, pressing it restarts timer and shows confirmation text, submitting `"12"` shows error and increments `shakeTrigger`, submitting `"1234"` calls `signInWithOtp`.
- Tapping `"Change Phone Number"` navigates to `'PhoneSignIn'`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest __tests__/features/auth/phoneOtpScreens.test.tsx`
Expected: FAIL — missing screens.

- [ ] **Step 3: Implement `PhoneSignIn` and `OtpVerification` (`.tsx`, `.styles.ts`, `use<Name>.ts`)**

Match Stitch copy verbatim (`"Enter Your Phone Number"`, `"Standard SMS rates may apply."`, `"Use Email & Password Instead"`, `"Verify Your Number"`, `"Resend in 00:45"`, `"Verify & Continue"`, `"Change Phone Number"`).

- [ ] **Step 4: Run tests and TypeScript check**

Run: `npx jest __tests__/features/auth/phoneOtpScreens.test.tsx && npx tsc --noEmit`
Expected: PASS and 0 TS errors.

- [ ] **Step 5: Commit Milestone 6c**

```bash
git add src/features/auth/screens/PhoneSignIn src/features/auth/screens/OtpVerification src/features/auth/index.ts src/app/navigation/AuthNavigator.tsx __tests__/features/auth/phoneOtpScreens.test.tsx
git commit -m "feat(auth): implement PhoneSignIn and OtpVerification screens"
```

---

### Task 10: ForgotPasswordScreen & ResetPasswordScreen + Final Auth Barrel *(Milestone 6d)*

**Files:**
- Create: `src/features/auth/screens/ForgotPassword/ForgotPasswordScreen.tsx`, `ForgotPasswordScreen.styles.ts`, `useForgotPasswordScreen.ts`
- Create: `src/features/auth/screens/ResetPassword/ResetPasswordScreen.tsx`, `ResetPasswordScreen.styles.ts`, `useResetPasswordScreen.ts`
- Modify: `src/features/auth/index.ts` & `src/app/navigation/AuthNavigator.tsx` (wire final 2 routes; remove any temporary placeholder)
- Test: `__tests__/features/auth/passwordRecoveryScreens.test.tsx`

- [ ] **Step 1: Write failing tests in `__tests__/features/auth/passwordRecoveryScreens.test.tsx`**

Pin Review Focus #5:
- `ForgotPasswordScreen`: invalid email shows error; valid email renders inline confirmation banner + `"Continue to Reset Password"` button that navigates to `'ResetPassword'` with `{ email }`.
- `ResetPasswordScreen`: `"abcdefgh"` shows only first rule passing; `"coffee!9"` shows both rules passing; mismatched confirm password blocks submit with error; matching valid passwords navigate to `'SignIn'` with `{ resetSuccess: true }`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest __tests__/features/auth/passwordRecoveryScreens.test.tsx`
Expected: FAIL — missing screens.

- [ ] **Step 3: Implement `ForgotPassword` and `ResetPassword` (`.tsx`, `.styles.ts`, `use<Name>.ts`) and finalize `src/features/auth/index.ts`**

Match Stitch copy verbatim (`"Forgot Password?"`, `"Send Reset Link"`, `"Create New Password"`, `"At least 8 characters"`, `"Includes a number or symbol"`, `"Reset Password"`, `"Back to Sign In"`).

- [ ] **Step 4: Run tests and TypeScript check**

Run: `npx jest __tests__/features/auth/passwordRecoveryScreens.test.tsx && npx tsc --noEmit`
Expected: PASS and 0 TS errors.

- [ ] **Step 5: Commit Milestone 6d**

```bash
git add src/features/auth/screens/ForgotPassword src/features/auth/screens/ResetPassword src/features/auth/index.ts src/app/navigation/AuthNavigator.tsx __tests__/features/auth/passwordRecoveryScreens.test.tsx
git commit -m "feat(auth): implement ForgotPassword and ResetPassword screens"
```

---

### Task 11: Final Verification & Cross-Platform Check *(Milestone 7)*

**Files:**
- Modify: `__tests__/App.test.tsx` (update smoke test if needed for `AuthProvider` / `ThemeProvider` / Navigation mocks)

- [ ] **Step 1: Run static checks and full Jest suite**

Run: `npx tsc --noEmit && npm run lint && npm test`
Expected: 0 TypeScript errors, 0 ESLint errors, all Jest test suites passing.

- [ ] **Step 2: Verify architectural constraints**

Check:
- `git status` shows `src/features/menu/types.ts` untouched.
- No `expo-` packages in `package.json`.
- No cross-feature deep imports (grep `features/.*/(components|hooks|screens|context)` outside the owning feature).
- No raw `#hex` colors inside `*.tsx` screen files.

- [ ] **Step 3: Run and visually verify on iOS simulator & Android emulator**

Run `npm run ios` and `npm run android` (or report clearly if a simulator/SDK isn't available locally). Verify:
- Sora font renders with distinct Regular/Medium/SemiBold weights.
- All 7 Stitch auth screens, keyboard avoidance, animations, dark/light mode, and all 3 role stacks (`customer`, `barista`, `admin`) via email + dev role switcher.

- [ ] **Step 4: Final commit**

```bash
git add __tests__/App.test.tsx
git commit -m "test: update App smoke test for auth flow and verify milestone 7"
```

---

## Self-Review Check

- **Spec coverage:** Every Stitch token, all 4 component families, all 7 screens, RBAC (`customer`/`barista`/`admin` + `RoleGuard`), feature-based barrels, `.tsx`/`.styles.ts`/`use<Name>.ts` separation, RN `0.89` SPM constraint, No Expo constraint, Sora fonts, `Animated` 60fps transitions, and pause-and-verify learning checkpoints are mapped to Tasks 1–11.
- **Type consistency:** `UserRole`, `UserProfile`, `CountryOption`/`CountryCode`, `ValidationResult`, `PasswordRule`, `AuthStackParamList`, `AuthContext` methods, and `ROLE_CONFIG` match verbatim across Tasks 2–10.
- **Review Focus:** All 5 high-risk failure modes are explicitly pinned to tests in Tasks 4, 5, 6, and 10.
- **No filler:** Unambiguous file paths, signatures, copy, and test assertions without dumping full implementation transcripts.
