import React, { useState } from 'react';
import { Pressable } from 'react-native';
import { ThemedText } from './ThemedText';
import { commonStyles, responsive } from '@/constants/Styles';

interface WebActionButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary';
}

export const WebActionButton: React.FC<WebActionButtonProps> = ({ title, onPress, variant = 'primary' }) => {
    const [isHovered, setIsHovered] = useState(false);

    const buttonStyle = variant === 'primary'
        ? [commonStyles.button, commonStyles.buttonPrimary]
        : [commonStyles.button, commonStyles.buttonSecondary];

    const textStyle = variant === 'primary'
        ? [responsive.isLargeScreen ? commonStyles.textXl : commonStyles.textLg, commonStyles.fontSemibold, commonStyles.textWarmButtonText]
        : [responsive.isLargeScreen ? commonStyles.textXl : commonStyles.textLg, commonStyles.fontSemibold, commonStyles.textWarmPrimary];

    return (
        <Pressable
            onPress={onPress}
            onHoverIn={() => setIsHovered(true)}
            onHoverOut={() => setIsHovered(false)}
            style={({ pressed }) => [
                buttonStyle,
                {
                    minWidth: responsive.isLargeScreen ? 180 : 160,
                    paddingVertical: responsive.isLargeScreen ? 20 : 16,
                    paddingHorizontal: responsive.isLargeScreen ? 32 : 24
                },
                isHovered && {
                    opacity: 0.9,
                    transform: [{ scale: 1.02 }],
                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                    transition: 'all 0.2s ease-in-out'
                },
                pressed && {
                    opacity: 0.8,
                    transform: [{ scale: 0.98 }]
                }
            ]}
        >
            <ThemedText style={textStyle}>
                {title}
            </ThemedText>
        </Pressable>
    );
};