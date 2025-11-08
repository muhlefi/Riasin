import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  value: string;
  placeholder?: string;
  onChangeText: (t: string) => void;
  onSubmit?: () => void;
};

export default function SearchBar({
  value,
  onChangeText,
  onSubmit,
  placeholder = 'Cari nama MUA atau lokasi...',
}: Props) {
  return (
    <View style={styles.wrap} accessible accessibilityRole="search" accessibilityLabel="Pencarian">
      <Ionicons name="search" size={24} color="#333" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#8F8F8F"
        style={styles.input}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap:{ flexDirection:'row', alignItems:'center', backgroundColor:'#FFE8EE', height:44, borderRadius:16, marginHorizontal:16, marginBottom:12, paddingHorizontal:12 },
  input:{ flex:1, marginLeft:8, color:'#333' },
});
