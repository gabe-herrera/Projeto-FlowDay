import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import MorningCheckin from './src/screens/MorningCheckin';
import EnergyMap from './src/screens/EnergyMap';
import FocusDay from './src/screens/FocusDay';
import QuickCapture from './src/screens/QuickCapture';
import Retrospective from './src/screens/Retrospective';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#534AB7',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: { borderTopWidth: 0.5, borderTopColor: '#E0E0E0', paddingBottom: 4 },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Energia: 'flash-outline',
            Foco: 'checkbox-outline',
            Ideias: 'bulb-outline',
            Retro: 'bar-chart-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Energia" component={EnergyMap} />
      <Tab.Screen name="Foco" component={FocusDay} />
      <Tab.Screen name="Ideias" component={QuickCapture} />
      <Tab.Screen name="Retro" component={Retrospective} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Checkin" component={MorningCheckin} />
        <Stack.Screen name="Main" component={TabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
