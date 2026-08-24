import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { MotiView } from 'moti';
import type { ComponentProps } from 'react';
import { StyleSheet } from 'react-native';

import { Colors } from '@/constants/theme';

type TabIconProps = {
  name: ComponentProps<typeof Ionicons>['name'];
  focused: boolean;
};

function TabIcon({ name, focused }: TabIconProps) {
  return (
    <MotiView
      animate={{ scale: focused ? 1.15 : 1 }}
      transition={{ type: 'timing', duration: 200 }}
      style={styles.iconWrapper}>
      <Ionicons name={name} size={22} color={focused ? Colors.accent : Colors.textSecondary} />
      <MotiView
        animate={{ opacity: focused ? 1 : 0, scale: focused ? 1 : 0.5 }}
        transition={{ type: 'timing', duration: 200 }}
        style={styles.dot}
      />
    </MotiView>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.accent,
        tabBarInactiveTintColor: Colors.textSecondary,
        tabBarStyle: styles.tabBar,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Semilla',
          tabBarIcon: ({ focused }) => <TabIcon name={focused ? 'aperture' : 'aperture-outline'} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="message"
        options={{
          title: 'Mensaje',
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'chatbox-ellipses' : 'chatbox-ellipses-outline'} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="password"
        options={{
          title: 'Contraseña',
          tabBarIcon: ({ focused }) => <TabIcon name={focused ? 'key' : 'key-outline'} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="vault"
        options={{
          title: 'Vault',
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'lock-closed' : 'lock-closed-outline'} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopColor: Colors.border,
    borderTopWidth: 1,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.accent,
  },
});
