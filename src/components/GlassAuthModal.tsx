import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { GlassCard } from './GlassCard';
import { GlassTheme } from '../constants/glassTheme';
import { useAuth } from '../contexts/AuthContext';

interface GlassAuthModalProps {
  visible: boolean;
  onClose: () => void;
}

export const GlassAuthModal: React.FC<GlassAuthModalProps> = ({ visible, onClose }) => {
  const { signIn, signUp } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      setErrorMessage('Lütfen e-posta ve şifrenizi girin.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Şifre en az 6 karakter olmalıdır.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      if (isSignUp) {
        const { error } = await signUp(email.trim(), password, fullName.trim());
        if (error) {
          setErrorMessage(error.message);
        } else {
          setSuccessMessage('Kayıt başarılı! Oturum açıldı.');
          setTimeout(() => {
            onClose();
          }, 800);
        }
      } else {
        const { error } = await signIn(email.trim(), password);
        if (error) {
          setErrorMessage(error.message);
        } else {
          setSuccessMessage('Giriş başarılı!');
          setTimeout(() => {
            onClose();
          }, 600);
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.modalOverlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <GlassCard style={styles.modalContainer} intensity={GlassTheme.blur.modal}>
          {/* Header & Close Button */}
          <View style={styles.headerRow}>
            <Text style={styles.modalTitle}>
              {isSignUp ? 'Hesap Oluştur' : 'Giriş Yap'}
            </Text>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeBtn}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Feather name="x" size={20} color={GlassTheme.colors.textMuted} />
            </TouchableOpacity>
          </View>

          {/* Subtitle */}
          <Text style={styles.modalSubtitle}>
            {isSignUp
              ? 'Görevlerinizi bulutta yedekleyin ve tüm cihazlarınızdan erişin.'
              : 'Hesabınıza giriş yaparak kayıtlı görevlerinize ulaşın.'}
          </Text>

          {/* Tab Selector */}
          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[styles.tabBtn, !isSignUp && styles.tabBtnActive]}
              onPress={() => {
                setIsSignUp(false);
                setErrorMessage(null);
              }}
            >
              <Text
                style={[
                  styles.tabBtnText,
                  !isSignUp && styles.tabBtnTextActive,
                ]}
              >
                Giriş Yap
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tabBtn, isSignUp && styles.tabBtnActive]}
              onPress={() => {
                setIsSignUp(true);
                setErrorMessage(null);
              }}
            >
              <Text
                style={[
                  styles.tabBtnText,
                  isSignUp && styles.tabBtnTextActive,
                ]}
              >
                Kayıt Ol
              </Text>
            </TouchableOpacity>
          </View>

          {/* Error & Success Alerts */}
          {errorMessage && (
            <View style={styles.errorBox}>
              <Feather name="alert-circle" size={16} color={GlassTheme.colors.danger} />
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          )}

          {successMessage && (
            <View style={styles.successBox}>
              <Feather name="check-circle" size={16} color={GlassTheme.colors.success} />
              <Text style={styles.successText}>{successMessage}</Text>
            </View>
          )}

          {/* Form Fields */}
          {isSignUp && (
            <View style={styles.inputWrapper}>
              <Feather name="user" size={18} color={GlassTheme.colors.textMuted} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Ad Soyad"
                placeholderTextColor={GlassTheme.colors.textMuted}
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
              />
            </View>
          )}

          <View style={styles.inputWrapper}>
            <Feather name="mail" size={18} color={GlassTheme.colors.textMuted} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="E-posta Adresi"
              placeholderTextColor={GlassTheme.colors.textMuted}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Feather name="lock" size={18} color={GlassTheme.colors.textMuted} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Şifre"
              placeholderTextColor={GlassTheme.colors.textMuted}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeBtn}
            >
              <Feather
                name={showPassword ? 'eye-off' : 'eye'}
                size={18}
                color={GlassTheme.colors.textMuted}
              />
            </TouchableOpacity>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[styles.submitButton, loading && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color={GlassTheme.colors.white} />
            ) : (
              <Text style={styles.submitButtonText}>
                {isSignUp ? 'Hesabımı Oluştur' : 'Giriş Yap'}
              </Text>
            )}
          </TouchableOpacity>
        </GlassCard>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 420,
    padding: 24,
    borderRadius: GlassTheme.radius.xl,
    backgroundColor: 'rgba(20, 15, 45, 0.75)',
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: GlassTheme.colors.textPrimary,
  },
  closeBtn: {
    padding: 6,
    borderRadius: GlassTheme.radius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  modalSubtitle: {
    fontSize: 13,
    color: GlassTheme.colors.textMuted,
    lineHeight: 18,
    marginBottom: 18,
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: GlassTheme.radius.pill,
    padding: 4,
    marginBottom: 16,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: GlassTheme.radius.pill,
  },
  tabBtnActive: {
    backgroundColor: GlassTheme.glass.pillActiveBg,
    borderColor: GlassTheme.glass.pillActiveBorder,
    borderWidth: 1,
  },
  tabBtnText: {
    fontSize: 13,
    color: GlassTheme.colors.textMuted,
    fontWeight: '500',
  },
  tabBtnTextActive: {
    color: GlassTheme.colors.white,
    fontWeight: '600',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(244, 63, 94, 0.15)',
    borderColor: 'rgba(244, 63, 94, 0.4)',
    borderWidth: 1,
    borderRadius: GlassTheme.radius.md,
    padding: 10,
    marginBottom: 12,
    gap: 8,
  },
  errorText: {
    fontSize: 12,
    color: GlassTheme.colors.danger,
    flex: 1,
  },
  successBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(52, 211, 153, 0.15)',
    borderColor: 'rgba(52, 211, 153, 0.4)',
    borderWidth: 1,
    borderRadius: GlassTheme.radius.md,
    padding: 10,
    marginBottom: 12,
    gap: 8,
  },
  successText: {
    fontSize: 12,
    color: GlassTheme.colors.success,
    flex: 1,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderColor: 'rgba(255, 255, 255, 0.18)',
    borderWidth: 1,
    borderRadius: GlassTheme.radius.md,
    marginBottom: 12,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 46,
    color: GlassTheme.colors.textPrimary,
    fontSize: 14,
  },
  eyeBtn: {
    padding: 8,
  },
  submitButton: {
    backgroundColor: GlassTheme.colors.accentGlow,
    borderColor: GlassTheme.colors.accent,
    borderWidth: 1,
    borderRadius: GlassTheme.radius.md,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: GlassTheme.colors.white,
    fontSize: 15,
    fontWeight: '600',
  },
});
