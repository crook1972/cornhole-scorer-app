import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppNavigation } from './src/navigation';
import { useStore } from './src/store/useStore';

export default function App() {
  const loadData = useStore((s) => s.loadData);

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <StatusBar style="light" />
      <AppNavigation />
    </>
  );
}
