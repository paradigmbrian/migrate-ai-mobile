import { NavigatorScreenParams } from '@react-navigation/native';

// Root Stack Navigator
export type RootStackParamList = {
  Welcome: undefined;
  AccountCreation: undefined;
  Login: undefined;
  Main: NavigatorScreenParams<MainTabParamList>;
  Checklist: { checklistId: string };
  Profile: undefined;
  Settings: undefined;
  Help: undefined;
};

// Main Tab Navigator
export type MainTabParamList = {
  Home: undefined;
  Checklists: undefined;
  Progress: undefined;
  Profile: undefined;
};

// Screen Props Types
export interface MainScreenProps {
  navigation: any;
  route: any;
}

export interface ChecklistDetailScreenProps {
  navigation: any;
  route: {
    params: {
      checklistId: string;
    };
  };
}
