import React from 'react';
import { View, Text } from 'react-native';
import { GREEN, GOLD, WHITE } from '../constants/colors';

export default function Header({ styles }) {
  return (
    <View style={styles.header}>
      <View style={styles.brandRow}>
        <View style={styles.logo}>
          <Text style={styles.logoM}>M</Text>
          <Text style={styles.logoCoin}>🪙</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.brand}>MARKING <Text style={{ color: GOLD }}>MONEY</Text></Text>
          <Text style={styles.tag}>Earn • Connect • Grow</Text>
        </View>
        <Text style={styles.bell}>🔔</Text>
      </View>
      <View style={styles.flag}>
        <View style={{ flex: 1, backgroundColor: GREEN }} />
        <View style={{ flex: 1, backgroundColor: WHITE }} />
        <View style={{ flex: 1, backgroundColor: GREEN }} />
      </View>
    </View>
  );
}
