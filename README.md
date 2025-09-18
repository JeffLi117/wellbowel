# WellBowel - Digestive Health App 🏥

A modern, cross-platform digestive health application built with React Native and Expo, featuring a beautiful warm theme inspired by modern design principles.

## 🎨 **Styling System**

WellBowel uses a **custom styling system** that provides:
- **Tailwind-like convenience** with utility classes
- **React Native StyleSheet performance** and reliability
- **Universal compatibility** across web, iOS, and Android
- **No external dependencies** or configuration headaches

### **Key Features**
- Warm, inviting color palette
- Comprehensive utility system (`commonStyles.p4`, `commonStyles.textXl`, etc.)
- Pre-built component styles (`commonStyles.button`, `commonStyles.card`)
- Responsive design helpers
- Type-safe styling with TypeScript

📖 **See [STYLING_GUIDE.md](./STYLING_GUIDE.md) for complete documentation**

## 🚀 **Getting Started**

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npx expo start
   ```

3. **Choose your platform**
   - Press `w` for web development
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app

## 📱 **Platform Support**

- **Web** - Full responsive web app
- **iOS** - Native iOS app
- **Android** - Native Android app
- **Cross-platform** - Single codebase, multiple platforms

## 🏗️ **Project Structure**

```
wellbowel/
├── app/                    # Expo Router app directory
│   ├── (tabs)/           # Tab-based navigation
│   ├── _layout.tsx       # Root layout
│   └── auth.tsx          # Authentication screen
├── components/            # Reusable UI components
│   ├── FriendlyLanding.tsx  # Landing page
│   └── ...               # Other components
├── constants/             # App constants and themes
│   ├── Colors.ts         # Color palette
│   └── Styles.ts         # Styling system
├── hooks/                 # Custom React hooks
├── assets/                # Images, fonts, and static files
└── amplify/               # AWS Amplify backend
```

## 🎯 **Key Components**

### **FriendlyLanding**
The main landing page featuring:
- Hero section with call-to-action buttons
- Feature cards highlighting app benefits
- Warm, inviting design aesthetic
- Responsive layout for all screen sizes

### **Styling System**
Located in `constants/Styles.ts`:
- Utility classes for common styling needs
- Pre-built component styles
- Responsive design helpers
- Theme-aware color system

## 🌐 **Web Development**

For web development, the app automatically detects the platform and renders appropriately. The styling system works seamlessly across all platforms.

## 🔧 **Development Commands**

```bash
# Start development server
npm start

# Start web development
npm run web

# Start iOS development
npm run ios

# Start Android development
npm run android

# Lint code
npm run lint

# Reset project (creates clean app directory)
npm run reset-project
```

## 📚 **Learn More**

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [AWS Amplify](https://docs.amplify.aws/)

## 🤝 **Contributing**

This project uses a custom styling system designed for maximum compatibility and performance. When adding new components:

1. Use the existing utility system first
2. Add new utilities to `constants/Styles.ts` when needed
3. Follow the established patterns in existing components
4. Maintain the warm theme aesthetic

## 📄 **License**

This project is part of the WellBowel digestive health application.

---

**Built with ❤️ using React Native, Expo, and a custom styling system**
