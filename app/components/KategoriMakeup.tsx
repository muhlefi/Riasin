import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from 'react-native';

type Category = { id: string; name: string; iconUrl: string };

type Props = {
  data: Category[];
  onPressItem?: (c: Category) => void;
  onPressMore?: () => void;
};

export default function KategoriMakeup({ data, onPressItem, onPressMore }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Kategori Makeup</Text>
        <TouchableOpacity onPress={onPressMore} accessibilityRole="button" accessibilityLabel="Menu Lainnya">
          <Text style={styles.more}>Menu Lainnya ></Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        keyExtractor={(it) => it.id}
        numColumns={4}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => onPressItem?.(item)}
            style={styles.pill}
            accessibilityRole="button"
            accessibilityLabel={`Kategori ${item.name}`}
          >
            <View style={styles.pillIcon}>
              <Image
                source={{ uri: item.iconUrl }}
                style={styles.iconImg}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.pillText}>{item.name}</Text>
          </TouchableOpacity>
        )}
        scrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 16, paddingTop: 16, marginBottom: 8 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#1F2937', marginBottom: 6 },
  more: { color: '#E85B81', fontWeight: '600' },

  pill: { width: 80, height: 90, backgroundColor: '#FFE8EE', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  pillIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFD6E7', marginBottom: 6, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  iconImg: { width: 44, height: 44 }, // sesuaikan ukuran gambar di lingkaran
  pillText: { color: '#374151', fontSize: 12, textAlign: 'center' },
});
