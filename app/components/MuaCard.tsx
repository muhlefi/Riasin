import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

type Props = {
  name: string;
  rating: number;      // contoh: 4.8
  photoUri: string;
  onPress?: () => void;
  fullWidth?: boolean; // true untuk list 1 kolom
};

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

const RatingOneStar = ({ rating }: { rating: number }) => (
  <View style={styles.ratingRow}>
    <Text style={styles.star}>★</Text>
    <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
  </View>
);

export default function MuaCard({
  name,
  rating,
  photoUri,
  onPress,
  fullWidth = false,
}: Props) {
  return (
    <View style={{ width: fullWidth ? '100%' : '48%' }}>
      <View
        style={styles.card}
        accessible
        accessibilityRole="summary"
        accessibilityLabel={`MUA ${name} rating ${rating}`}
      >
        <Image source={{ uri: photoUri }} style={styles.photo} resizeMode="cover" />

        <View style={styles.body}>
          <Text style={styles.name} numberOfLines={1}>{name}</Text>
          <RatingOneStar rating={rating} />
          <TouchableOpacity
            onPress={onPress}
            style={styles.cta}
            accessibilityRole="button"
            accessibilityLabel={`Lihat detail ${name}`}
          >
            <Text style={styles.ctaText}>Lihat Detail</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { marginBottom: 8, color: '#111827', fontWeight: '700' },

  card: {
    backgroundColor: '#FFE0E8',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  photo: { width: '100%', height: 140, borderRadius: 12, backgroundColor: '#E5E7EB' },
  body: { paddingTop: 8 },
  name: { color: '#111827', fontWeight: '600', marginBottom: 6 },

  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  star: { fontSize: 12, color: '#F59E0B' },
  ratingText: { marginLeft: 6, color: '#6B7280', fontSize: 12 },

  cta: {
    marginTop: 4,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E85B81',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: { color: '#FFF', fontWeight: '600' },
});
