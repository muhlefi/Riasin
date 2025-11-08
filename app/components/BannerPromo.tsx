import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';

type Props = {
  imageUri: string;
  onPress?: () => void;
};

export default function BannerPromo({ imageUri, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={styles.touch}
      accessibilityRole="imagebutton"
      accessibilityLabel="Banner promo"
    >
      <View style={styles.card}>
        <Image
          source={{ uri: imageUri }}
          style={styles.img}
          resizeMode="cover"     // isi penuh kartu
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touch: { marginTop: 8, marginHorizontal: 16 },
  card: {
    borderRadius: 12,
    overflow: 'hidden',        // clip sudut ke anak (Image)
    backgroundColor: '#FFD6E7',
    height: 180,
    // bayangan
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  img: { width: '100%', height: '100%' }, // isi penuh wrapper
});
