import React, { useState } from 'react';
import { Pressable } from 'react-native';
import { ThemedText } from './ThemedText';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { commonStyles, responsive } from '@/constants/Styles';

interface WebFeatureCardProps {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    description: string;
    onPress?: () => void;
}

export const WebFeatureCard: React.FC<WebFeatureCardProps> = ({ icon, title, description, onPress}) => {

    const [isHovered, setIsHovered] = useState(false);

    return (
        <Pressable
            onHoverIn={() => setIsHovered(true)}
            onHoverOut={() => setIsHovered(false)}
            style={({ pressed }) => [
                commonStyles.card,
                {
                    width: 280,
                    minHeight: 200,
                    alignItems: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease-in-out'
                },
                isHovered && {
                    opacity: 0.9,
                    transform: [{ scale: 1.02 }],
                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                    transition: 'all 0.2s ease-in-out'
                },
                pressed && {
                    opacity: 0.9,
                    transform: [{ scale: 0.98 }]
                }
            ]}
            onPress={onPress}
        >
            <Pressable
                style={[
                    {
                        width: 64,
                        height: 64,
                        borderRadius: 32,
                        marginBottom: 20,
                        backgroundColor: Colors.warm.primary,
                        alignItems: 'center',
                        justifyContent: 'center'
                    }
                ]}
            >
                <Ionicons name={icon} size={28} color={Colors.warm.buttonText} />
            </Pressable>
            <ThemedText type="subtitle" style={[commonStyles.textXl, commonStyles.fontSemibold, commonStyles.textCenter, commonStyles.textWarmText]}>
                {title}
            </ThemedText>
            <ThemedText style={[commonStyles.textBase, commonStyles.textCenter, commonStyles.opacity75, commonStyles.textWarmText]}>
                {description}
            </ThemedText>
        </Pressable>
    );
};