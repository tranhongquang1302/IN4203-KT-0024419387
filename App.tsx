import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import BookingScreen from './screens/BookingScreen';
import DetailScreen from './screens/DetailScreen';
import HomeScreen from './screens/HomeScreen';
import { colors } from './theme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const studentId = '0024419387';

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.bg,
    card: colors.bg,
    text: colors.ink,
    border: colors.line,
    primary: colors.brand,
  },
};

export default function App() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <StatusBar style="dark" />
      <Stack.Navigator screenOptions={{ headerShadowVisible: false, headerBackButtonDisplayMode: 'minimal' }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: `Homestay - ${studentId}`, headerTitleAlign: 'center' }}
        />
        <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết homestay' }} />
        <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Đặt phòng' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
