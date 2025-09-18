import React from 'react';
import { TouchableOpacity } from 'react-native';
import { ThemedText } from './ThemedText';
import { commonStyles, responsive } from '@/constants/Styles';

interface MobileActionButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary';
}

export const MobileActionButton: React.FC<MobileActionButtonProps> = ({ title, onPress, variant = 'primary' }) => {
    const buttonStyle = variant === 'primary'
        ? [commonStyles.button, commonStyles.buttonPrimary]
        : [commonStyles.button, commonStyles.buttonSecondary];

    const textStyle = variant === 'primary'
        ? [responsive.isLargeScreen ? commonStyles.textXl : commonStyles.textLg, commonStyles.fontSemibold, commonStyles.textWarmButtonText]
        : [responsive.isLargeScreen ? commonStyles.textXl : commonStyles.textLg, commonStyles.fontSemibold, commonStyles.textWarmPrimary];

    return (
        <TouchableOpacity
            style={[
                buttonStyle,
                {
                    minWidth: responsive.isLargeScreen ? 180 : 160,
                    paddingVertical: responsive.isLargeScreen ? 20 : 16,
                    paddingHorizontal: responsive.isLargeScreen ? 32 : 24
                }
            ]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <ThemedText style={textStyle}>
                {title}
            </ThemedText>
        </TouchableOpacity>
    );
};