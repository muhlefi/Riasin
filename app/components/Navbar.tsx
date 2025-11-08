import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';

type Props = {
  avatarUri?: string;
  logoUri?: string;
  onPressNotif?: () => void;
  onPressFavorite?: () => void;
  iconNotifUri?: string;
  iconFavUri?: string;
};

export default function Navbar({
  avatarUri,
  logoUri,
  iconNotifUri = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAENSURBVHgB7ZU7CsJAEIZnAr4KIa1WyQ28kUfwESFauak0guIR9EQeQStjZ7ARETJuFPG14mxioehXhITN/N9usswCfDvIfTFw/CoBjAEoREBRGrpTTp0BTAhIyKspb62TiMfLFcyFMPObQo0wFlwLYWJkyCv1O4vEgpUzqEWXmavKQ2nyyiN3rC04hUe8T0HYeCZRCoJ2z6K9MXs+84eYcFfc2rYQ4f2I+ifvscsPjyEzu8nVVSNKAQFWQBNErLIFUqEtkFgagvfxF/yiIGj5XUhI0HysxftwotuuqQuSPCtGrnd+vllB2vBjBqbP0IJ9ZC4df33VABflYdvm1LF3EVLUiIPj1hwRefApHAD9jl7EthzAsQAAAABJRU5ErkJggg==', // ganti nanti
  iconFavUri = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAATCAYAAACQjC21AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAEdSURBVHgBrZNBTsJAFIb/9xTX3WJY4A30JOoJrCcQxYVdWTbWhRg9geUI3oAbyBEaE3TL1lTn+YZA0kBbBjpf0kn7+vfrTOYNYcH3XdKVX7qCUAhIoKVMgDG3ZNB+jDLXDNnhs/9wto+9t0VoDQKFegUGEpdnaEZkzttP0Zjmf835o0rmjkpb5oSR031zmUWCvxw9FtAxPMGgU1azN6HSZbt2eINmdoYTeEMmrD31Dk8YkRH/mINU7zM0J+s8RykfvVxrU8olGrJ0sB1shwvJADsiokdPHXNx8cVXP0m1dIEt0OP42hlGveUzrQa2k8rocBiFxQqVxdyk67JK4WZpuaxWWC2tllkYNdgPi7tvd7NO5sz0NomnN0nskv0HW8uDLww0o4oAAAAASUVORK5CYII=',
  onPressNotif,
  onPressFavorite,
}: Props) {
  return (
    <View style={styles.container}>
      {/* Kiri */}
      <View style={styles.sideLeft}>
        <Image
          source={{ uri: avatarUri ?? 'data:image/png;base64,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' }}
          style={styles.avatar}
        />
      </View>

      {/* Tengah (brand/logo) absolutely centered */}
      <View pointerEvents="none" style={styles.centerWrap}>
        <Image
          source={{ uri: logoUri ?? 'https://riasin.vercel.app/assets/logo-CKRzeAUG.png' }}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Kanan */}
      <View style={styles.sideRight}>
        <TouchableOpacity
          onPress={onPressNotif}
          accessibilityRole="button"
          accessibilityLabel="Notifikasi"
          style={styles.iconTap}
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        >
          <Image source={{ uri: iconNotifUri }} style={styles.iconImg} resizeMode="contain" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onPressFavorite}
          accessibilityRole="button"
          accessibilityLabel="Favorit"
          style={[styles.iconTap, { marginLeft: 12 }]} // jarak kecil antar ikon
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        >
          <Image source={{ uri: iconFavUri }} style={styles.iconImg} resizeMode="contain" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const SIDE_WIDTH = 88; // ruang tetap untuk kiri/kanan agar logo bisa benar-benar center

const styles = StyleSheet.create({
  container: {
    height: 72,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    marginTop: 48,
  },

  // sisi kiri/kanan punya lebar tetap
  sideLeft: {
    position: 'absolute',
    left: 16,
    top: 0,
    bottom: 0,
    width: SIDE_WIDTH,
    justifyContent: 'center',
  },
  sideRight: {
    position: 'absolute',
    right: 16,
    top: 0,
    bottom: 0,
    width: SIDE_WIDTH,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },

  // pusat benar-benar di tengah layar
  centerWrap: {
    position: 'absolute',
    left: 0, right: 0, top: 0, bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F3F4F6' },
  logo: { width: 100, height: 100 },
  iconTap: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  iconImg: { width: 24, height: 24 },
});
