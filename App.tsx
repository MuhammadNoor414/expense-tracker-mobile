import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ExpenseProvider } from '@/context/ExpenseContext';
import { RootNavigator } from '@/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <ExpenseProvider>
        <StatusBar style="light" />
        <RootNavigator />
      </ExpenseProvider>
    </SafeAreaProvider>
  );
}
