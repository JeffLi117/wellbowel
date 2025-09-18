import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Image, Dimensions, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from './ThemedText';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { commonStyles, combineStyles, responsive } from '@/constants/Styles';
import { FontStyles } from '@/constants/Fonts';
import { WebActionButton } from './WebActionButton';
import { WebFeatureCard } from './WebFeatureCard';

export const FriendlyLanding: React.FC = () => {
    const router = useRouter();

    const handleGetStarted = () => {
        router.push('/auth');
    };

    const handleLearnMore = () => {
        console.log('Learn More pressed');
    };

    const handleFeaturePress = (feature: string) => {
        console.log(`${feature} feature pressed`);
    };

    return (
        <ScrollView style={commonStyles.container}>
            {/* Header */}
            <View style={[commonStyles.row, commonStyles.spaceBetween, commonStyles.alignCenter, commonStyles.px5, commonStyles.py4, commonStyles.border, { borderBottomColor: Colors.warm.border }]}>
                <View style={[commonStyles.column, commonStyles.alignStart, commonStyles.justifyStart]}>
                    <ThemedText type="title" style={[commonStyles.text3xl, commonStyles.fontBold, commonStyles.textWarmText, FontStyles.fascinateHeader]}>
                        WellBowel
                    </ThemedText>
                    <ThemedText style={[commonStyles.textSm, commonStyles.fontNormal, commonStyles.textWarmText, FontStyles.chocolateBase, commonStyles.fontItalic]}>
                        It's the sh*t
                    </ThemedText>
                </View>
                <View style={[commonStyles.row, { gap: 32 }]}>
                    <Pressable style={[commonStyles.py2, commonStyles.px3]}>
                        <ThemedText style={[commonStyles.textBase, commonStyles.fontMedium, commonStyles.textWarmText]}>
                            About
                        </ThemedText>
                    </Pressable>
                    <Pressable style={[commonStyles.py2, commonStyles.px3]}>
                        <ThemedText style={[commonStyles.textBase, commonStyles.fontMedium, commonStyles.textWarmText]}>
                            Help
                        </ThemedText>
                    </Pressable>
                </View>
            </View>

            {/* Hero Section */}
            <View style={[
                commonStyles.row,
                commonStyles.px5,
                {
                    paddingVertical: responsive.isLargeScreen ? 120 : 100,
                    gap: responsive.isLargeScreen ? 100 : 80,
                    alignItems: 'center',
                    minHeight: responsive.isLargeScreen ? 900 : 800,
                    maxWidth: responsive.isLargeScreen ? 1600 : 1400,
                    alignSelf: 'center'
                }
            ]}>
                <View style={{
                    flex: 1,
                    gap: responsive.isLargeScreen ? 48 : 40,
                    maxWidth: responsive.isLargeScreen ? 600 : 550,
                    paddingRight: responsive.isLargeScreen ? 40 : 20
                }}>
                    <ThemedText type="title" style={[
                        responsive.isLargeScreen ? commonStyles.text6xl : commonStyles.text5xl,
                        commonStyles.fontBold,
                        commonStyles.textWarmText,
                        FontStyles.fascinateHeader,
                        {
                            lineHeight: responsive.isLargeScreen ? 72 : 56,
                            marginBottom: 8
                        }
                    ]}>
                        Your personal wellness companion for digestive health
                    </ThemedText>
                    <ThemedText style={[
                        responsive.isLargeScreen ? commonStyles.text2xl : commonStyles.textXl,
                        responsive.isLargeScreen ? commonStyles.opacity75 : commonStyles.opacity75,
                        commonStyles.textWarmText,
                        {
                            lineHeight: responsive.isLargeScreen ? 36 : 32,
                            marginBottom: 16
                        }
                    ]}>
                        Track your bowel movements, symptoms, and sync with MyFitnessPal or Cronometer to understand your personal patterns
                    </ThemedText>

                    <View style={[commonStyles.row, { gap: responsive.isLargeScreen ? 32 : 24, marginTop: responsive.isLargeScreen ? 40 : 32 }]}>
                        <WebActionButton title="Get Started" onPress={handleGetStarted} />
                        <WebActionButton title="Learn More" onPress={handleLearnMore} variant="secondary" />
                    </View>
                </View>
                <View style={{
                    flex: responsive.isLargeScreen ? 1.3 : 1.2,
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingLeft: responsive.isLargeScreen ? 40 : 20
                }}>
                    <Image
                        source={{ uri: 'https://res.cloudinary.com/dj7hjkjud/image/upload/v1755703861/7900_7_08_walmve.jpg' }}
                        style={{
                            width: responsive.isLargeScreen ? 750 : 650,
                            height: responsive.isLargeScreen ? 750 : 650,
                            borderRadius: responsive.isLargeScreen ? 60 : 50,
                            maxWidth: '100%',
                            aspectRatio: 1
                        }}
                    />
                </View>
            </View>

            {/* Features Section */}
            <View style={[commonStyles.px5, { paddingVertical: 80, gap: 40 }]}>
                <ThemedText type="subtitle" style={[commonStyles.text4xl, commonStyles.fontBold, commonStyles.textCenter, commonStyles.textWarmText, FontStyles.fascinateHeader, { marginBottom: 40 }]}>
                    Why choose WellBowel?
                </ThemedText>

                <View style={[commonStyles.row, { flexWrap: 'wrap', gap: 24, justifyContent: 'center' }]}>
                    <WebFeatureCard
                        icon="analytics"
                        title="Smart Tracking"
                        description="Monitor bowel movements, symptoms, and diet patterns with intelligent insights"
                        onPress={() => handleFeaturePress('Smart Tracking')}
                    />
                    <WebFeatureCard
                        icon="sync"
                        title="App Integration"
                        description="Sync with MyFitnessPal, Cronometer, and other nutrition apps seamlessly"
                        onPress={() => handleFeaturePress('App Integration')}
                    />
                    <WebFeatureCard
                        icon="shield-checkmark"
                        title="Privacy First"
                        description="Your personal wellness data stays private and secure on your device"
                        onPress={() => handleFeaturePress('Privacy First')}
                    />
                    <WebFeatureCard
                        icon="trending-up"
                        title="Personal Insights"
                        description="Discover patterns in your digestive wellness with clear, actionable data"
                        onPress={() => handleFeaturePress('Personal Insights')}
                    />
                </View>
            </View>

            {/* CTA Section */}
            <View style={[commonStyles.center, commonStyles.shadowLg, commonStyles.bgWarmContrastLightBlue, { padding: 60, gap: 24 }]}>
                <ThemedText type="subtitle" style={[commonStyles.text3xl, commonStyles.fontBold, commonStyles.textCenter, commonStyles.textWarmText, FontStyles.fascinateHeader]}>
                    Ready to understand your digestive wellness better?
                </ThemedText>
                <ThemedText style={[commonStyles.textLg, commonStyles.textCenter, commonStyles.opacity75, commonStyles.textWarmText, { marginBottom: 10 }]}>
                    Join thousands of users tracking their personal wellness patterns
                </ThemedText>
                <WebActionButton title="Start Tracking" onPress={handleGetStarted} />
            </View>
        </ScrollView>
    );
};