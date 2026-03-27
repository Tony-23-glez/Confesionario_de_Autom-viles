import React from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, Alert,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import CartItem from '../components/CartItem';
import { CartItem as CartItemType } from '../hooks/useCart';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  cart: CartItemType[];
  total: number;
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, qty: number) => void;
};

export default function CartScreen({ cart, total, onRemove, onUpdateQuantity }: Props) {
  
  const handleCheckout = () => {
    Alert.alert('✅ Order placed!', `Total: $${total.toFixed(2)}`);
  };

  if (cart.length === 0) {
    return (
      <SafeAreaView style={styles.empty}>
        <Text style={styles.emptyIcon}>🛒</Text>
        <Text style={styles.emptyText}>Your cart is empty</Text>
        <Text style={styles.emptySubtext}>Go add some products!</Text>
      </SafeAreaView>
    );
  }

  return (
    // GestureHandlerRootView es REQUERIDO para que Swipeable funcione
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>My Cart 🛒</Text>
        <Text style={styles.subtitle}>{cart.length} items — swipe to delete</Text>

        <FlatList
          data={cart}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <CartItem
              item={item}
              onRemove={onRemove}
              onUpdateQuantity={onUpdateQuantity}
            />
          )}
          contentContainerStyle={{ paddingBottom: 100 }}
        />

        {/* Footer con total y botón */}
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
          </View>
          <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
            <Text style={styles.checkoutText}>Checkout →</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8ff' },
  title: { fontSize: 24, fontWeight: '700', color: '#1a1a2e', paddingHorizontal: 20, paddingTop: 16 },
  subtitle: { fontSize: 13, color: '#888', paddingHorizontal: 20, marginBottom: 12 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8f8ff' },
  emptyIcon: { fontSize: 60, marginBottom: 16 },
  emptyText: { fontSize: 20, fontWeight: '700', color: '#1a1a2e' },
  emptySubtext: { fontSize: 14, color: '#888', marginTop: 6 },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 12, elevation: 8,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  totalLabel: { fontSize: 16, color: '#888' },
  totalAmount: { fontSize: 22, fontWeight: '700', color: '#1a1a2e' },
  checkoutBtn: {
    backgroundColor: '#6366f1', borderRadius: 16,
    padding: 16, alignItems: 'center',
  },
  checkoutText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});