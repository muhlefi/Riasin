import React, { useState, useMemo } from 'react';
import { View, StyleSheet, FlatList, Text, ScrollView } from 'react-native';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import BannerPromo from '../components/BannerPromo';
import KategoriMakeup from '../components/KategoriMakeup';
import MuaCard from '../components/MuaCard';

type Mua = { id: string; name: string; rating: number; photoUri: string };

const KATEGORI = [
  { id: 'wisuda', name: 'Wisuda', iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACoAAAAqCAYAAADFw8lbAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAATeSURBVHgB1ZlfaFtVHMe/5+amWf+kCVWQDtxiKwgi2D5U3RiYiyAiyDr3ILoXxQdxiA6mg4kyK/igINhRfBlOREUfdKsPKsIgmS86O22E0TKEeodV+2emIWnr8ufes985SZomvffm3iRt2AfSNDe/e+43v/M7v3PO7zA0CI9Nh4HCEBTlILgZoStDAKNrCJdMUvTS5TvHRXqPM20kjgZh8AiPTUVL4p7dJMotJJ5N0r3jTHsg4eVG10KlQIZT9G8UrSEOrj7HtGHdjXFdobKLlcIp6r5j2A4YPoCpjpHglLOZAzz2UwTMFyOzCLYVpoP7NCfvKnZf8NgvQ2Dq9PaLlE8jhxgx+UwbLD1aFMnIk54HS7NQhuCa1UDbInTnutsWEqsO14ZBlVA5cFh+uo0iS8iYHd48wKpjVIxusAiaIJPPIW0W0BwUs1JLhQ2PFrtc/RMNwBnD14lL+P73XxEKhbC4sIBkMonRhw7gBe0xNAyHVp7NKkLjU2LwRF01wGQjuLK8gIkfvkGgs5OuFZtSFAWLi4v0sfJ5dXUVJw49hX2Ru+V9Hoiz6IhWfmR5lE+7uTNNXfved+eQvLEOv9+/5ftaoZvJZrMYuKMfbxw+gl6fCleUvFq0ZsorTj/VpId+eflnXLiSQE9Pj7T0qQGY3NLYtp1AIIC/U0kcPTuB/65fxxMP7sfRRx6v42U2CuFZKTo+tQKbnGnmHwXrWgFzuyqgh176Zw9Onz/gylz0gJnP4/MXX7UzEenqLlUuNpwSu7qCVCaAdR6EG8TvSVzd7dpWxO/+e+51MpPLSdH1UdQhHHwNqykNExe+xf+FvGX8lanEqH17pmnCZ5h458jz2BvuQ33YqEo/6+H6hnnc2d2Ld0efxr9rGRz/9Az6+/tRKHjLl2Lwzc/P46OXT2BvyI3AMkZEeNT9fE7xZ5gGlpeXsbS0JC8NDg4iGAwiT3Fmhc/nk907OzsrP4ve4Ka3HEVT+v1CaAQNUO7+ubk56dnu7m4pWlwXLxECMzMzUqQQy1yPRit42JtHbVBVVeZI4TURf7quo6OjQ34nRLaAsIIWwjmXwoTwViOEprzcQA5rGpN7jFHSSEK5J6F7esMo2AwcN+RyOQz03Q6P6CRU8bRtFXx18m05BXolk8ngx/c/RAOQRzmuwSO37erCb+Nn8PrhZyAScTqdlvFZi7i2trYGxeA4/dJx/PXZeewOe8mf5YZwkZX26zE7G5OPgHWcpIX/k/WaQ5abuGEUYBgGdvn86KQEz7zHo5VQjbpeFV3vGKd8/RzcEGAKQmoH+gKd6KKR3xKRpE0s8xS5L+HsE0dT5Q+0DyoBYWPPxCcdbRXKSYqOtkB1KilB/CntS+JO9mb2TbSBeHmPX5mZOMasbcnEEO9XseNQEQ0VFUWkVzkbr7VVAl9A8V8GC5xtoEjZBKRlcxGiZq73vUUWetWl3IBIiGDmfV53kE1ABQippUKV0GIGMMT21NO02lo2KntVGrasnpi2TxeFKrRHLDnKPGRVfrRc5smRJsVyHTuHbSVPanK685Yo5MrbZRj4h62yQcsQbRcrd7qTmYfDBllE+xgtPWzAmNsjnQaOb2T5+hjt1g6ikeMbua7gk17PnJpK4aUqS7RUGxCiI6g6EBO7B0YDk10rrifURL3TDztuAmkG3AmDVGvkAAAAAElFTkSuQmCC' },
  { id: 'nikah', name: 'Pernikahan', iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACoAAAAqCAYAAADFw8lbAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAhBSURBVHgB1VlZbFxXGf7OvXf2xTPeYxPbiRwgSUviQNyFBOySB+gDdSshJKSKFh5RSVCKkMrSVEIFCg8NCPUJlQqJB6SIVCiIJ8YVoEgpbdKqStt0Gyv2JHYm9ni2O3fvf86dzcuM77hJpP7S6N65Z7nfv//nvwzbJCd1MQGYByFJD8Gxx+jJQYDRMySqU3L0S4urg1foOsumD89im8TQITmpV6eq4B5rAuWVCDw7S2tPs+nJS50s9AxUAGR4mm6ncGtoFo7yOJueSHuZvCVQoWLJfJrUdwK3gxieh608Q4Bz7ae1ISd1fgxMTtG0MdxWYmk48nQ76UqtBpzUhYNgysXbD1K8jQRipcQ7W9CmEnVBMpJkx87ySYkihDO9maNtAHrn1N2SCKwysd4M1gAVjsOMbanbsm2o+3aj7PNT9JJQuXoVgzcKUGQJnZOw2YlmB1u7C/fuDkDajo1FQ0Mm4od2zxcESPGcQPuHh1E8tA9L8SAyRoU06sA7kc0KLE3Q60NC5cpH8EgcpH7/BPJFtbqBg2AkhPz1ecgkxUDfEMxSmd7gyiIaDiJw/g3IUgc5xsF0LZspDcjKi57XE6h8fxKLmSzKFR3x3m786/Fj+OxgL2SfT3DvWBbkYAgDP30R6vJNhII+DO7oQWJxGZ7JTTCz/FawWw0LU17WcpClWAhvVWzkCmU44ShenjmARCQMpQpSvENRYBs6Mie/ASMQwWpBxeWKiWIs3IkZTImMWANK6jnudeVKRUVhZBg+nyJeeP6JB+FL9mK0L7lmnlYqwjJNsFg3Ss99TzyTZRmlkSGUSNreic00gMKZ8bSGBOE78iWsVu3SF4nBtmxY9DPJgepbM4bdh4/ga8d/Dq1conU2WCjmMlosQznyRWHj3nA63+XRSKqK1lNgX9BVqLqJfKki/qsLaQGKh6CaNg1dw+jkUey59ytgmoqvP/UbaJUK7BvzYpwzmS+pKHp3KlFOcmea8jLbJiSJI5MoaxpM7igUKy2tLMa4CXDn2fvAg9hx9yGgUoZmWshns+jqt/DAyVO4uMKZ6yJzsAVz1v5x4K0P4I3YjETW/1VPU+mn6gYkCjf8RcmVOfgX3kE8kcQ3v/0o7v/+D2ExmURqkEFJWEp/hFhvD669dwV+YsKXfhPJ5TkaYmK9U4253sga4zbqSe3XbUMEcpIdgWWI5zM4/9cX8Mh3HkNXIoEgef/Avv1wTIOka2N4/10IhMMYufsA4A/g5it/R7yQESA5mSTx66YOT8TkAxzomJe51lC/uBqm67G6L4qaOyyv5vGD40/iV798ToQlyAqeffa3+NHJp3BtcUnM4SZsKuHqHqa4Brn6PZGT4DbqSaLJ0c+gpOpQK64UsuP3Qs+vwCLTC+bD+OMffke2qRFHljCTn518ggaCWEi9Tak1BkctIjP+ZbKfIu1hUKYKINjTTfY9V5dyG0p4rhhUzZVCiYAykljq0Ukcff4stPlV+s+gXl/hcamxgGyZP5MUCaU3P0DsxAso/OJhIe2yqokpZWLcA0hBHGhuq0nX8qvCPjlp5FBKKILQ0C74wl1YpsJDjjsIdEfw+ul/QKcIYNDv9d+fQygZQdfuPqhT91E6DUMepHIiEEJFd7VikgmsGho8UI6AOlsC9Q8P1u+5ExiFHIKJPsyf+wtysWHIAUqn6TQmfvIIshfeR/bV93HoxzOiUPH3RJCxozD+9zJYJA6nlKfw1gj2hbAn708TUGnLY6sed52Aa8nikZ1u9h3/NT4882f4ozFc+dwxlANRaCt5DN0zjh2Te0j0BqlKwQX/KKRIFPp/ziD4rSfFWh6TayoP7hyGB8pRwsbcVmfRxMgICsUSbc7DrjuZX4/97TXoxZwIVxoVHsWlayjScz7LtEwUkiOQ+yiglfOInjoDp5ogakxznsMUa/Fhpj0AamBw1Z/FFmRbriNxg27OfEZp1Q3exEAyd9WNQfR2nsc5+J7CPD1igq1mkHysHk9tT5XULIUnhVRvcjttGaZUUqMA7GCNl9qSDMm2MH7l3+jetUd4uq6qQgQ+cjhmmzhszOE1304YlLWUaiHCs1OtJqnF5TaU48Wzws8lTur/L1GVsmmpt1Iu1j2eS4rDNGU/hjKXkMgtUBAPwE8ZSOiRxv2BQJULDoCBkiomDZI2LCxKUbyrDCJI97XqyaK4m9cqiAeCLXAyofFamddS/SoVw820a3QIey+fQ7RwA6bkR7RvAPH+AWzddJExYKs4qr+HsZ2Da0aK7aI59anqQKvnktnN5indXU1/qII/9ydYshtSIgMDVJNGkO/dDTXCq7Gm3E12XQknke/bRQwpdUaoKET/u/+FIzXQ2bEoWtBs7YzfODM5eIZ2mVo/06A4V5cp1aNUfbibExBj9C6Kg25lX4lSJT+8F0tvX4afMCX2fh627jphJdKNQGkZXTeqZ0fFT40Ru64Efy8xOZ/dCJOaaLXbOltCqg47vX5usLu38WepEUZ8/OxOAJppKVvGP9NdOEu/xay6ZqwSpX0so7Fv6Wb9XonFsBEkO93chFhnHfIpmpFufiIFG5mDUTxsvCkErDuk9cUVDPWQo3X70N+11rYZOY8tN/aSjQYj9obalBoQAkvTE6xnxD3fU7fkjvedqrR5Z2+Dv7Hp+9K8UQUPxcptIOo72Q9v1n7cNDAITxNgnTTuHLXs5AlM7VZ+Khq5YrkwA9/EZtHglhHf2+3cpdtN6+Bjg3Ay3p+awq2hWR67vX7S2cbnG9GnOkHVyUPYzucbh73EU3an35w6BtpM1S7LVLU3wEGPYc0HMX56YOSYbM6tJ5RLW339aEUfA4xGZyT23Ye2AAAAAElFTkSuQmCC' },
  { id: 'tunangan', name: 'Tunangan', iconUrl: 'data:image/png;base64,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' },
  { id: 'reguler', name: 'Reguler', iconUrl: 'data:image/png;base64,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' },
];

const REKOM: Mua[] = [
  { id: '1', name: 'Laraz Makeup', rating: 4.8, photoUri: 'https://riasin.vercel.app/assets/laraz-BjCadq9K.png' },
  { id: '2', name: 'Naja_Wedding', rating: 4.8, photoUri: 'https://riasin.vercel.app/assets/naja-CpEuZwga.png' },
];

const IKUTI: Mua[] = [
  { id: 'a', name: 'Marisamedimua', rating: 4.8, photoUri: 'https://riasin.vercel.app/assets/mua-L-ca9Dxe.png' },
];

export default function HomeScreen() {
  const tabBarHeight = useBottomTabBarHeight();
  const [query, setQuery] = useState('');

  const header = useMemo(() => (
    <View>
      <Navbar />
      <View style={{ marginTop: 20 }}>
        <SearchBar value={query} onChangeText={setQuery} onSubmit={() => { }} />
      </View>
      <BannerPromo imageUri="https://riasin.vercel.app/assets/banner-CplqtZAD.png" />
      <KategoriMakeup data={KATEGORI} onPressItem={() => { }} onPressMore={() => { }} />
    </View>
  ), [query]);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#FFFFFF' }}
      contentContainerStyle={{ paddingBottom: tabBarHeight + 12 }}
      showsVerticalScrollIndicator={false}
    >
      <View>
        {header}
        <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: '#1F2937', marginBottom: 6 }}>
            Rekomendasi MUA untuk Kamu
          </Text>
        </View>
      </View>

      <FlatList
        data={REKOM}
        keyExtractor={(it) => it.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 16 }}
        renderItem={({ item }) => (
          <MuaCard
            name={item.name}
            rating={item.rating}
            photoUri={item.photoUri}
            onPress={() => { }}
          />
        )}
        scrollEnabled={false}
      />

      <View style={{ paddingHorizontal: 16, marginTop: 12, marginBottom: 8 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#1F2937', marginBottom: 6 }}>
          MUA yang kamu ikuti
        </Text>
      </View>

      <View style={{ paddingHorizontal: 16 }}>
        <FlatList
          data={IKUTI}
          keyExtractor={(it) => it.id}
          renderItem={({ item }) => (
            <MuaCard
              name={item.name}
              rating={item.rating}
              photoUri={item.photoUri}
              onPress={() => { }}
            />
          )}
          scrollEnabled={false}
        />
      </View>
    </ScrollView>
  );
}
