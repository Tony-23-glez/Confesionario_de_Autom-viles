import React from 'react';
import {
  View, Text, Image, TouchableOpacity, StyleSheet, Alert
} from 'react-native';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import { CartItem as CartItemType } from '../hooks/useCart';

type Props = {
  item: CartItemType;
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, qty: number) => void;
};

export default function CartItem({ item, onRemove, onUpdateQuantity }: Props) {
  
  // Lo que aparece al deslizar a la derecha (eliminar)
  const renderRightActions = () => (
    <TouchableOpacity
      style={styles.deleteAction}
      onPress={() => onRemove(item.id)}
    >
      <Text style={styles.deleteText}>🗑️{'\n'}Delete</Text>
    </TouchableOpacity>
  );

  return (
    <Swipeable renderRightActions={renderRightActions}>
      <View style={styles.container}>
        <Image source={{ uri: item.imagen }} style={styles.image} />
        <View style={styles.details}>
          <Text style={styles.name} numberOfLines={1}>{item.modelo}</Text>
          <Text style={styles.price}>${item.price.toFixed(2)}</Text>
          <View style={styles.quantityRow}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => onUpdateQuantity(item.id, item.quantity - 1)}
            >
              <Text style={styles.qtyText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.quantity}>{item.quantity}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => onUpdateQuantity(item.id, item.quantity + 1)}
            >
              <Text style={styles.qtyText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.subtotal}>
          ${(item.price * item.quantity).toFixed(2)}
        </Text>
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  image: { width: 64, height: 64, borderRadius: 10, marginRight: 12 },
  details: { flex: 1 },
  name: { fontSize: 14, fontWeight: '600', color: '#1a1a2e', marginBottom: 2 },
  price: { fontSize: 12, color: '#888', marginBottom: 6 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: {
    width: 26, height: 26, borderRadius: 13,
    backgroundColor: '#f0f0ff', justifyContent: 'center', alignItems: 'center',
  },
  qtyText: { fontSize: 16, color: '#6366f1', fontWeight: '700' },
  quantity: { fontSize: 16, fontWeight: '700', color: '#1a1a2e' },
  subtotal: { fontSize: 14, fontWeight: '700', color: '#6366f1', marginLeft: 8 },
  deleteAction: {
    backgroundColor: '#ef4444',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    marginVertical: 6,
    marginRight: 16,
    borderRadius: 14,
  },
  deleteText: { color: '#fff', fontSize: 12, fontWeight: '700', textAlign: 'center' },
});