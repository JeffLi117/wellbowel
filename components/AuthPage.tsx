import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, TextInput, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';

interface AuthFormProps {
  mode: 'login' | 'signup';
  onSubmit: (email: string, password: string, name?: string) => void;
  onModeChange: (mode: 'login' | 'signup') => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ mode, onSubmit, onModeChange }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme || 'light'];

  const handleSubmit = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    
    if (mode === 'signup' && !name) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }

    onSubmit(email, password, mode === 'signup' ? name : undefined);
  };

  const isLogin = mode === 'login';

  return (
    <View style={styles.formContainer}>
      <ThemedText type="title" style={styles.formTitle}>
        {isLogin ? 'Welcome Back!' : 'Create Account'}
      </ThemedText>
      <ThemedText style={styles.formSubtitle}>
        {isLogin 
          ? 'Sign in to continue your health journey' 
          : 'Start your journey to better digestive health'
        }
      </ThemedText>

      {!isLogin && (
        <View style={styles.inputContainer}>
          <Ionicons name="person" size={20} color={colors.icon} style={styles.inputIcon} />
          <TextInput
            style={[styles.input, { color: colors.text, borderColor: colors.icon }]}
            placeholder="Full Name"
            placeholderTextColor={colors.icon}
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />
        </View>
      )}

      <View style={styles.inputContainer}>
        <Ionicons name="mail" size={20} color={colors.icon} style={styles.inputIcon} />
        <TextInput
          style={[styles.input, { color: colors.text, borderColor: colors.icon }]}
          placeholder="Email Address"
          placeholderTextColor={colors.icon}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="lock-closed" size={20} color={colors.icon} style={styles.inputIcon} />
        <TextInput
          style={[styles.input, { color: colors.text, borderColor: colors.icon }]}
          placeholder="Password"
          placeholderTextColor={colors.icon}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          autoCapitalize="none"
        />
        <TouchableOpacity
          style={styles.passwordToggle}
          onPress={() => setShowPassword(!showPassword)}
        >
          <Ionicons 
            name={showPassword ? "eye-off" : "eye"} 
            size={20} 
            color={colors.icon} 
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.submitButton, { backgroundColor: colors.primary }]}
        onPress={handleSubmit}
        activeOpacity={0.8}
      >
        <ThemedText style={styles.submitButtonText}>
          {isLogin ? 'Sign In' : 'Create Account'}
        </ThemedText>
      </TouchableOpacity>

      <View style={styles.modeToggle}>
        <ThemedText style={styles.modeToggleText}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
        </ThemedText>
        <TouchableOpacity onPress={() => onModeChange(isLogin ? 'signup' : 'login')}>
          <ThemedText style={[styles.modeToggleLink, { color: colors.primary }]}>
            {isLogin ? 'Sign Up' : 'Sign In'}
          </ThemedText>
        </TouchableOpacity>
      </View>

      {isLogin && (
        <TouchableOpacity style={styles.forgotPassword}>
          <ThemedText style={[styles.forgotPasswordText, { color: colors.primary }]}>
            Forgot Password?
          </ThemedText>
        </TouchableOpacity>
      )}
    </View>
  );
};

export const AuthPage: React.FC = () => {
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme || 'light'];
  const router = useRouter();

  const handleAuthSubmit = (email: string, password: string, name?: string) => {
    if (authMode === 'login') {
      console.log('Login attempt:', { email, password });
      // Handle login logic here
    } else {
      console.log('Signup attempt:', { email, password, name });
      // Handle signup logic here
    }
  };

  const handleModeChange = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <ThemedText type="title" style={[styles.logo, { color: colors.primary }]}>
          WellBowel
        </ThemedText>
        <View style={styles.placeholder} />
      </View>

      {/* Auth Form */}
      <View style={styles.content}>
        <AuthForm
          mode={authMode}
          onSubmit={handleAuthSubmit}
          onModeChange={handleModeChange}
        />
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <ThemedText style={styles.footerText}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </ThemedText>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  formContainer: {
    gap: 24,
  },
  formTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  formSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 10,
  },
  inputContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: 16,
    zIndex: 1,
  },
  input: {
    flex: 1,
    height: 56,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 48,
    fontSize: 16,
  },
  passwordToggle: {
    position: 'absolute',
    right: 16,
    padding: 8,
  },
  submitButton: {
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  modeToggle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  modeToggleText: {
    fontSize: 16,
  },
  modeToggleLink: {
    fontSize: 16,
    fontWeight: '600',
  },
  forgotPassword: {
    alignItems: 'center',
    marginTop: 10,
  },
  forgotPasswordText: {
    fontSize: 16,
    fontWeight: '500',
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.6,
    lineHeight: 20,
  },
});
