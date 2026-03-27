import React, { useState } from 'react';
import {
  View, Text, FlatList, ScrollView,
  TouchableOpacity, StyleSheet,
} from 'react-native';
import { products, categorias } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Product } from '../data/products';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  onAddToCart: (product: Product) => void;
  cartCount: number;
};

export default function ShopScreen({ onAddToCart, cartCount }: Props) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const filtered = selectedCategory === 'ALL'
    ? products
    : products.filter(p => p.categoria === selectedCategory);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, Shopper 👋</Text>
          <Text style={styles.subtitle}>Find what you need</Text>
        </View>
        <View style={styles.cartBadge}>
          <Text style={styles.cartIcon}>🛒</Text>
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </View>
      </View>

      {/* Filtro de categorías - scrollable horizontal */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesScroll}
        contentContainerStyle={styles.categoriesContent}
      >
        {categorias.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryChip,
              selectedCategory === cat && styles.categoryChipActive,
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === cat && styles.categoryTextActive,
            ]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Grid de productos - 2 columnas */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        numColumns={2}                    // ← 2 columnas responsive
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <ProductCard product={item} onAddToCart={onAddToCart} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8ff' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  greeting: { fontSize: 22, fontWeight: '700', color: '#1a1a2e' },
  subtitle: { fontSize: 14, color: '#888', marginTop: 2 },
  cartBadge: { position: 'relative' },
  cartIcon: { fontSize: 28 },
  badge: {
    position: 'absolute', top: -4, right: -4,
    backgroundColor: '#ef4444', borderRadius: 10,
    width: 20, height: 20, justifyContent: 'center', alignItems: 'center',
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  categoriesScroll: { maxHeight: 50 },
  categoriesContent: { paddingHorizontal: 16, gap: 8 },
  categoryChip: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, backgroundColor: '#fff',
    borderWidth: 1, borderColor: '#e0e0e0',
    marginRight: 8,
  },
  categoryChipActive: { backgroundColor: '#6366f1', borderColor: '#6366f1' },
  categoryText: { fontSize: 13, color: '#888', fontWeight: '500' },
  categoryTextActive: { color: '#fff' },
  list: { paddingHorizontal: 8, paddingTop: 12, paddingBottom: 20 },
  row: { justifyContent: 'flex-start' },
});