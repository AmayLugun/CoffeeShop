import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { ActivityIndicator, TextInput } from 'react-native';
import { Button, InputField } from '../../src/components';
import { ThemeProvider } from '../../src/theme';

function renderWithTheme(element: React.ReactElement) {
  let tree!: ReactTestRenderer.ReactTestRenderer;
  act(() => {
    tree = ReactTestRenderer.create(<ThemeProvider>{element}</ThemeProvider>);
  });
  return tree;
}

describe('Button', () => {
  it('calls onPress when enabled', () => {
    const onPress = jest.fn();
    const tree = renderWithTheme(
      <Button label="Sign In" onPress={onPress} testID="btn" />,
    );
    act(() => {
      const btn = tree.root.findByProps({
        testID: 'btn',
        accessibilityRole: 'button',
      });
      btn.props.onPress();
    });
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('disables interaction and shows spinner when loading', () => {
    const onPress = jest.fn();
    const tree = renderWithTheme(
      <Button label="Sign In" loading onPress={onPress} testID="btn-loading" />,
    );
    const btn = tree.root.findByProps({
      testID: 'btn-loading',
      accessibilityRole: 'button',
    });
    expect(btn.props.accessibilityState).toEqual({
      disabled: true,
      busy: true,
    });
    expect(tree.root.findAllByType(ActivityIndicator)).toHaveLength(1);
  });
});

describe('InputField', () => {
  it('toggles secureTextEntry when password toggle is pressed', () => {
    const tree = renderWithTheme(
      <InputField
        label="Password"
        value="secret123"
        onChangeText={jest.fn()}
        isPassword
        testID="pw"
      />,
    );
    const input = tree.root.findByType(TextInput);
    expect(input.props.secureTextEntry).toBe(true);

    act(() => {
      tree.root.findByProps({ testID: 'pw-toggle' }).props.onPress();
    });
    expect(tree.root.findByType(TextInput).props.secureTextEntry).toBe(false);
  });

  it('renders error message when error prop is provided', () => {
    const tree = renderWithTheme(
      <InputField
        label="Email"
        value=""
        onChangeText={jest.fn()}
        error="Email is required"
      />,
    );
    expect(
      tree.root.findByProps({ children: 'Email is required' }),
    ).toBeTruthy();
  });
});
