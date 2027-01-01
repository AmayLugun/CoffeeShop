import React,{ useMemo } from "react";
import { useTheme } from "../../theme";
import { createChipStyles } from "./Chip.styles";
import { Pressable } from "react-native";
import { AppText } from "../AppText/AppText";

export interface ChipProps{
    label: string;
    selected?: boolean;
    onPress: () => void;
    testID?: string;
}

export function Chip({label, selected = false, onPress,testID}: ChipProps){
    const { colors } = useTheme();
    const styles = useMemo(() => createChipStyles(colors), [colors]);

    return (
        <Pressable
            testID={testID}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={onPress}
            style={[styles.base, selected && styles.selected]}>
            <AppText
            variant="labelMd" color={selected? 'onPrimary': 'onSurface'}>
                {label}
            </AppText>
</Pressable>
    );
}