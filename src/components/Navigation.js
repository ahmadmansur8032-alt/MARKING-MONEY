import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export default function Navigation({ page, go, styles }) {
  return (
    <View style={styles.nav}>
      {[
        ['home', '🏠', 'Home'],
        ['explore', '🔍', 'Explore'],
        ['wallet', '👛', 'Wallet'],
        ['chat', '💬', 'Chat'],
        ['profile', '👤', 'Profile']
      ].map(([p, icon, label]) => (
        <TouchableOpacity
          key={p}
          onPress={() => go(p)}
          style={styles.navItem}
        >
          <Text style={{ fontSize: 19 }}>{icon}</Text>
          <Text style={[styles.navText, page === p && styles.navActive]}>
            {label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
