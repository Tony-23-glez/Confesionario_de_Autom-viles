import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Text } from 'react-native';
import ShopScreen from './src/screens/ShopScreen';
import CartScreen from './src/screens/CartScreen';
import { useCart } from './src/hooks/useCart';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();

export default function App() {
  // El hook vive aquí para compartirse entre pantallas
  const { cart, addToCart, removeFromCart, updateQuantity, total, itemCount } = useCart();

  return (
    <SafeAreaProvider> 
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: '#fff',
              borderTopWidth: 0,
              elevation: 12,
              shadowOpacity: 0.1,
              height: 60,
              paddingBottom: 8,
            },
            tabBarActiveTintColor: '#6366f1',
            tabBarInactiveTintColor: '#999',
          }}
        >
          <Tab.Screen
            name="Shop"
            options={{
              tabBarIcon: ({ color }) => <Text style={{ fontSize: 22 }}>🏪</Text>,
              tabBarLabel: 'Shop',
            }}
          >
            {/* Pasamos props al screen */}
            {() => <ShopScreen onAddToCart={addToCart} cartCount={itemCount} />}
          </Tab.Screen>

          <Tab.Screen
            name="Cart"
            options={{
              tabBarIcon: ({ color }) => <Text style={{ fontSize: 22 }}>🛒</Text>,
              tabBarLabel: 'Cart',
              tabBarBadge: itemCount > 0 ? itemCount : undefined, // ← Badge nativo
            }}
          >
            {() => (
              <CartScreen
                cart={cart}
                total={total}
                onRemove={removeFromCart}
                onUpdateQuantity={updateQuantity}
              />
            )}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}