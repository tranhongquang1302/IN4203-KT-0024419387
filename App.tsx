import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* TODO 1: replace MSSV with your student id */}
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Homestay - MSSV' }} />
        {/* TODO 5: register the Detail screen */}
        {/* TODO 6: register the Booking screen */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
