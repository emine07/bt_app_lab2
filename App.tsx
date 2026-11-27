import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ActivityIndicator,
  StatusBar as RNStatusBar,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassTheme } from './src/constants/glassTheme';
import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import { useTodos } from './src/hooks/useTodos';
import { GlassHeader } from './src/components/GlassHeader';
import { GlassFilterTabs } from './src/components/GlassFilterTabs';
import { GlassTodoItem } from './src/components/GlassTodoItem';
import { GlassInputBar } from './src/components/GlassInputBar';
import { GlassEmptyState } from './src/components/GlassEmptyState';
import { GlassBottomNav, AppTab } from './src/components/GlassBottomNav';
import { GlassProfileScreen } from './src/components/GlassProfileScreen';

function MainScreen() {
  const [activeTab, setActiveTab] = useState<AppTab>('todos');
  const {
    filteredTodos,
    loading,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    stats,
    syncLocalTodosToCloud,
  } = useTodos();

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {activeTab === 'todos' ? (
          <>
            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={GlassTheme.colors.accent} />
              </View>
            ) : (
              <FlatList
                data={filteredTodos}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                keyboardShouldPersistTaps="handled"
                ListHeaderComponent={
                  <View>
                    <GlassHeader stats={stats} />
                    <GlassFilterTabs
                      currentFilter={filter}
                      onSelectFilter={setFilter}
                      counts={{
                        all: stats.total,
                        active: stats.active,
                        completed: stats.completed,
                      }}
                    />
                  </View>
                }
                renderItem={({ item }) => (
                  <GlassTodoItem
                    item={item}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                  />
                )}
                ListEmptyComponent={<GlassEmptyState filter={filter} />}
              />
            )}

            {/* Quick Input Bar */}
            <GlassInputBar onAdd={addTodo} />
          </>
        ) : (
          /* Profile Screen */
          <GlassProfileScreen
            stats={stats}
            onSyncLocalTodos={syncLocalTodosToCloud}
          />
        )}

        {/* Bottom Floating Navigation */}
        <GlassBottomNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          pendingCount={stats.active}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <View style={styles.container}>
        <StatusBar style="light" />

        {/* Deep Cosmic Background Gradient */}
        <LinearGradient
          colors={GlassTheme.backgroundGradient}
          locations={GlassTheme.gradientLocations}
          style={StyleSheet.absoluteFill}
        />

        {/* Ambient background light orbs for frosted glass refraction */}
        <View style={[styles.ambientOrb, styles.orbTopRight]} pointerEvents="none" />
        <View style={[styles.ambientOrb, styles.orbCenterLeft]} pointerEvents="none" />
        <View style={[styles.ambientOrb, styles.orbBottomRight]} pointerEvents="none" />

        <MainScreen />
      </View>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070514',
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight || 24 : 0,
  },
  keyboardContainer: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 16,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Glowing ambient orbs for refraction through blur
  ambientOrb: {
    position: 'absolute',
    borderRadius: 9999,
  },
  orbTopRight: {
    top: -50,
    right: -50,
    width: 260,
    height: 260,
    backgroundColor: GlassTheme.ambientOrbs.orb1,
    opacity: 0.6,
  },
  orbCenterLeft: {
    top: '35%',
    left: -70,
    width: 220,
    height: 220,
    backgroundColor: GlassTheme.ambientOrbs.orb2,
    opacity: 0.45,
  },
  orbBottomRight: {
    bottom: 50,
    right: -40,
    width: 240,
    height: 240,
    backgroundColor: GlassTheme.ambientOrbs.orb3,
    opacity: 0.4,
  },
});
