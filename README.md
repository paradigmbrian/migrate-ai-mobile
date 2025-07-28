# Migrate Mobile App

A React Native mobile application that helps users create personalized migration checklists for international relocation.

## 🚀 Features

- **Progressive Onboarding**: Step-by-step setup for origin/destination countries and personal details
- **Personalized Checklists**: AI-generated migration checklists based on user profile
- **Progress Tracking**: Visual progress indicators and completion tracking
- **Gamification**: Achievement system and motivational elements
- **Offline Support**: Works without internet connection for basic features

## 🛠 Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation
- **State Management**: React Context + Local Storage
- **Styling**: StyleSheet with custom theme system
- **Code Quality**: ESLint + Prettier
- **Testing**: Jest + React Native Testing Library

## 📱 Platform Support

- iOS (13.0+)
- Android (API level 21+)
- Web (responsive)

## 🏗 Project Structure

```
src/
├── components/     # Reusable UI components
├── screens/        # Screen components
├── navigation/     # Navigation configuration
├── services/       # API and external services
├── utils/          # Utility functions
├── types/          # TypeScript type definitions
├── constants/      # App constants and theme
├── assets/         # Images, fonts, etc.
└── styles/         # Global styles and StyleSheet
```

## 🚀 Getting Started

### Prerequisites

- Node.js (18.0+)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd migrate-mobile-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Run on device/simulator**

   ```bash
   # iOS
   npm run ios

   # Android
   npm run android

   # Web
   npm run web
   ```

## 🧪 Development

### Code Quality

The project uses ESLint and Prettier for code quality. Run these commands before committing:

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Type check
npm run type-check
```

### Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Building

```bash
# Build for iOS
expo build:ios

# Build for Android
expo build:android

# Build for web
expo build:web
```

## 🎨 Design System

The app uses a consistent design system defined in `src/constants/theme.ts`:

- **Colors**: Primary, secondary, neutral, and status colors
- **Typography**: Font sizes, weights, and line heights
- **Spacing**: Consistent spacing scale
- **Shadows**: Platform-specific shadow definitions

### Usage

```typescript
import { theme } from '../constants/theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.textPrimary,
  },
});
```

## 📋 Development Guidelines

### Code Standards

- **TypeScript**: Use strict typing, avoid `any` types
- **Components**: Single responsibility, reusable components
- **Styling**: Use StyleSheet, no inline styles
- **Colors**: Use theme colors, no color literals
- **Naming**: Descriptive names, follow React Native conventions

### File Organization

- **Components**: One component per file, default export
- **Screens**: One screen per file, default export
- **Types**: Centralized in `src/types/index.ts`
- **Constants**: App-wide constants in `src/constants/`

### State Management

- **Local State**: Use `useState` for component-specific state
- **Global State**: Use React Context for app-wide state
- **Persistence**: Use AsyncStorage for offline data

## 🚀 Deployment

### Expo EAS Build

```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build for production
eas build --platform ios
eas build --platform android
```

### App Store Deployment

1. **iOS App Store**

   ```bash
   eas submit --platform ios
   ```

2. **Google Play Store**
   ```bash
   eas submit --platform android
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@migrate.ai or create an issue in the repository.

## 📈 Roadmap

- [ ] Backend API integration
- [ ] AI-powered checklist generation
- [ ] Push notifications
- [ ] Offline sync
- [ ] Multi-language support
- [ ] Advanced analytics
- [ ] Premium features
