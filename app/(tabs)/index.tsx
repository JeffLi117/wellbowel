import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { FriendlyLanding } from '@/components/FriendlyLanding';

export default function HomeScreen() {
  const router = useRouter();

  useEffect(() => {
    // On mobile platforms, redirect directly to auth
    if (Platform.OS !== 'web') {
      router.replace('/auth');
    }
  }, [router]);

  // Only show landing page on web
  if (Platform.OS === 'web') {
    return <FriendlyLanding />;
  }

  // Return null on mobile (will redirect to auth)
  return null;
}
