import 'react-native-gesture-handler';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import Tela1 from './src/screens/Tela1';
import Tela2 from './src/screens/Tela2';
import Tela3 from './src/screens/Tela3';
import Tela4 from './src/screens/Tela4';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <StatusBar style="light" />
          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: false,
              tabBarActiveTintColor: '#A855F7',
              tabBarInactiveTintColor: '#7D748B',
              tabBarStyle: {
                backgroundColor: '#110C16',
                borderTopColor: '#2A1735',
                height: 68,
                paddingBottom: 10,
                paddingTop: 8,
              },
              tabBarLabelStyle: {
                fontSize: 11,
                fontWeight: '700',
              },
              tabBarIcon: ({ color, size }) => {
                const iconMap: Record<string, keyof typeof MaterialCommunityIcons.glyphMap> = {
                  Pizza: 'pizza',
                  Hamburguer: 'hamburger',
                  Bebidas: 'cup',
                  Sobremesas: 'cake-variant',
                };

                return <MaterialCommunityIcons name={iconMap[route.name] ?? 'silverware-fork-knife'} color={color} size={size} />;
              },
            })}
          >
            <Tab.Screen name="Pizza" component={Tela1} />
            <Tab.Screen name="Hamburguer" component={Tela2} />
            <Tab.Screen name="Bebidas" component={Tela3} />
            <Tab.Screen name="Sobremesas" component={Tela4} />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
