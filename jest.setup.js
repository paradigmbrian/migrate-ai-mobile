// Mock React Native Elements components
jest.mock('@rneui/themed', () => {
  const CardTitle = ({ children, style }) => ({
    type: 'Card.Title',
    props: { children, style },
  });

  const Card = ({ children, containerStyle, title }) => ({
    type: 'Card',
    props: { children, containerStyle, title },
  });

  // Attach Title as a property of Card
  Card.Title = CardTitle;

  return {
    Card,
    Text: ({ children, style, onPress }) => ({
      type: 'Text',
      props: { children, style, onPress },
    }),
    Button: ({
      title,
      onPress,
      type,
      buttonStyle,
      titleStyle,
      disabled,
      loading,
    }) => ({
      type: 'Button',
      props: {
        title,
        onPress,
        type,
        buttonStyle,
        titleStyle,
        disabled,
        loading,
      },
    }),
    Input: ({
      label,
      value,
      onChangeText,
      errorMessage,
      disabled,
      autoCapitalize,
      autoCorrect,
      placeholder,
      keyboardType,
      maxLength,
    }) => ({
      type: 'Input',
      props: {
        label,
        value,
        onChangeText,
        errorMessage,
        disabled,
        autoCapitalize,
        autoCorrect,
        placeholder,
        keyboardType,
        maxLength,
      },
    }),
    Avatar: ({ size, rounded, title, containerStyle }) => ({
      type: 'Avatar',
      props: { size, rounded, title, containerStyle },
    }),
    Icon: ({ name, size, color, style }) => ({
      type: 'Icon',
      props: { name, size, color, style },
    }),
    ThemeProvider: ({ children }) => children,
  };
});

// Mock Expo modules
jest.mock('expo-status-bar', () => ({
  StatusBar: 'StatusBar',
}));

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Mock vector icons
jest.mock('@expo/vector-icons', () => ({
  MaterialIcons: 'MaterialIcons',
  Ionicons: 'Ionicons',
  FontAwesome: 'FontAwesome',
}));

// Mock React Native modules
jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  return {
    ...RN,
    Animated: {
      ...RN.Animated,
      timing: jest.fn(() => ({
        start: jest.fn(),
      })),
      Value: jest.fn(() => ({
        setValue: jest.fn(),
      })),
    },
  };
});

// Mock window object for real-time service
global.window = {
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
};

// Mock navigator object
global.navigator = {
  onLine: true,
};

// Global test utilities
global.console = {
  ...console,
  // Uncomment to ignore a specific log level
  // log: jest.fn(),
  // debug: jest.fn(),
  // info: jest.fn(),
  // warn: jest.fn(),
  // error: jest.fn(),
};
