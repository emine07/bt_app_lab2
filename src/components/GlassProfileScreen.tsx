import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { GlassCard } from './GlassCard';
import { GlassTheme } from '../constants/glassTheme';
import { useAuth } from '../contexts/AuthContext';
import { TodoStats } from '../types/todo';
import { GlassAuthModal } from './GlassAuthModal';

interface GlassProfileScreenProps {
  stats: TodoStats;
  onSyncLocalTodos: () => Promise<void>;
}

export const GlassProfileScreen: React.FC<GlassProfileScreenProps> = ({
  stats,
  onSyncLocalTodos,
}) => {
  const { user, profile, signOut } = useAuth();
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);

  const getInitials = (name?: string | null, email?: string | null) => {
    if (name) {
      const parts = name.trim().split(' ');
      if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
      }
      return name.slice(0, 2).toUpperCase();
    }
    if (email) {
      return email.slice(0, 2).toUpperCase();
    }
    return 'MK';
  };

  const handleSync = async () => {
    setSyncing(true);
    setSyncSuccess(false);
    try {
      await onSyncLocalTodos();
      setSyncSuccess(true);
      setTimeout(() => setSyncSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setSyncing(false);
    }
  };

  const handleSignOut = () => {
    Alert.alert(
      'Çıkış Yap',
      'Hesabınızdan çıkış yapmak istediğinize emin misiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Çıkış Yap',
          style: 'destructive',
          onPress: async () => {
            await signOut();
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Profil & Hesap</Text>
      </View>

      {/* User Info Card */}
      <GlassCard style={styles.profileCard} intensity={GlassTheme.blur.header}>
        <View style={styles.avatarRow}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>
              {getInitials(profile?.full_name, user?.email)}
            </Text>
          </View>

          <View style={styles.userInfo}>
            {user ? (
              <>
                <Text style={styles.userName}>
                  {profile?.full_name || user.email?.split('@')[0] || 'Kullanıcı'}
                </Text>
                <Text style={styles.userEmail}>{user.email}</Text>
                <View style={styles.syncBadge}>
                  <View style={styles.onlineDot} />
                  <Text style={styles.syncBadgeText}>Supabase Bulut Aktif</Text>
                </View>
              </>
            ) : (
              <>
                <Text style={styles.userName}>Misafir Kullanıcı</Text>
                <Text style={styles.userEmail}>Oturum açılmadı</Text>
                <View style={styles.guestBadge}>
                  <Text style={styles.guestBadgeText}>Cihaz İçi Depolama</Text>
                </View>
              </>
            )}
          </View>
        </View>

        {!user && (
          <TouchableOpacity
            style={styles.loginBannerBtn}
            onPress={() => setAuthModalVisible(true)}
            activeOpacity={0.8}
          >
            <Feather name="log-in" size={16} color={GlassTheme.colors.white} style={{ marginRight: 8 }} />
            <Text style={styles.loginBannerText}>Giriş Yap veya Kayıt Ol</Text>
          </TouchableOpacity>
        )}
      </GlassCard>

      {/* Stats Summary Cards */}
      <Text style={styles.sectionTitle}>Görev İstatistikleri</Text>
      <View style={styles.statsRow}>
        <GlassCard style={styles.statCard}>
          <Text style={styles.statValue}>{stats.total}</Text>
          <Text style={styles.statLabel}>Toplam Görev</Text>
        </GlassCard>

        <GlassCard style={styles.statCard}>
          <Text style={[styles.statValue, { color: GlassTheme.colors.success }]}>
            {stats.completed}
          </Text>
          <Text style={styles.statLabel}>Tamamlanan</Text>
        </GlassCard>

        <GlassCard style={styles.statCard}>
          <Text style={[styles.statValue, { color: GlassTheme.colors.accentCyan }]}>
            %{stats.completionRate}
          </Text>
          <Text style={styles.statLabel}>Başarı Oranı</Text>
        </GlassCard>
      </View>

      {/* Cloud & Local Actions */}
      <Text style={styles.sectionTitle}>Veri ve Yedekleme</Text>

      {user && (
        <TouchableOpacity activeOpacity={0.8} onPress={handleSync} disabled={syncing}>
          <GlassCard style={styles.actionCard}>
            <View style={styles.actionIconBox}>
              <Feather name="upload-cloud" size={20} color={GlassTheme.colors.accent} />
            </View>
            <View style={styles.actionTextBox}>
              <Text style={styles.actionTitle}>Yerel Görevleri Buluta Aktar</Text>
              <Text style={styles.actionSubtitle}>
                {syncSuccess
                  ? 'Tüm yerel görevler başarıyla aktarıldı!'
                  : 'Cihazdaki kayıtlı görevleri hesabınıza yedekleyin.'}
              </Text>
            </View>
            {syncing ? (
              <ActivityIndicator color={GlassTheme.colors.accent} />
            ) : (
              <Feather
                name={syncSuccess ? 'check' : 'chevron-right'}
                size={20}
                color={syncSuccess ? GlassTheme.colors.success : GlassTheme.colors.textMuted}
              />
            )}
          </GlassCard>
        </TouchableOpacity>
      )}

      {/* App & Backend Information */}
      <GlassCard style={styles.actionCard}>
        <View style={styles.actionIconBox}>
          <Feather name="database" size={20} color={GlassTheme.colors.accentCyan} />
        </View>
        <View style={styles.actionTextBox}>
          <Text style={styles.actionTitle}>Supabase PostgreSQL Arka Yüzü</Text>
          <Text style={styles.actionSubtitle}>
            Row Level Security (RLS) ile uçtan uca korumalı
          </Text>
        </View>
      </GlassCard>

      {/* Sign Out Button if logged in */}
      {user && (
        <TouchableOpacity
          style={styles.signOutBtn}
          onPress={handleSignOut}
          activeOpacity={0.8}
        >
          <Feather name="log-out" size={18} color={GlassTheme.colors.danger} style={{ marginRight: 8 }} />
          <Text style={styles.signOutText}>Çıkış Yap</Text>
        </TouchableOpacity>
      )}

      {/* Auth Modal */}
      <GlassAuthModal
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 16,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: GlassTheme.colors.textPrimary,
  },
  profileCard: {
    padding: 18,
    marginBottom: 20,
    borderRadius: GlassTheme.radius.xl,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(168, 85, 247, 0.25)',
    borderColor: GlassTheme.colors.accent,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '700',
    color: GlassTheme.colors.white,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: GlassTheme.colors.textPrimary,
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 13,
    color: GlassTheme.colors.textMuted,
    marginBottom: 6,
  },
  syncBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(52, 211, 153, 0.15)',
    borderColor: 'rgba(52, 211, 153, 0.35)',
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: GlassTheme.radius.pill,
    alignSelf: 'flex-start',
    gap: 6,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GlassTheme.colors.success,
  },
  syncBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: GlassTheme.colors.success,
  },
  guestBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderColor: 'rgba(255, 255, 255, 0.15)',
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: GlassTheme.radius.pill,
    alignSelf: 'flex-start',
  },
  guestBadgeText: {
    fontSize: 11,
    color: GlassTheme.colors.textMuted,
  },
  loginBannerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GlassTheme.colors.accentGlow,
    borderColor: GlassTheme.colors.accent,
    borderWidth: 1,
    borderRadius: GlassTheme.radius.md,
    paddingVertical: 10,
    marginTop: 16,
  },
  loginBannerText: {
    color: GlassTheme.colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: GlassTheme.colors.textSecondary,
    marginBottom: 10,
    marginLeft: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    padding: 14,
    alignItems: 'center',
    borderRadius: GlassTheme.radius.md,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: GlassTheme.colors.white,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: GlassTheme.colors.textMuted,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: GlassTheme.radius.md,
    marginBottom: 10,
  },
  actionIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  actionTextBox: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: GlassTheme.colors.textPrimary,
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 12,
    color: GlassTheme.colors.textMuted,
  },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(244, 63, 94, 0.12)',
    borderColor: 'rgba(244, 63, 94, 0.3)',
    borderWidth: 1,
    borderRadius: GlassTheme.radius.md,
    paddingVertical: 12,
    marginTop: 14,
  },
  signOutText: {
    color: GlassTheme.colors.danger,
    fontSize: 14,
    fontWeight: '600',
  },
});
