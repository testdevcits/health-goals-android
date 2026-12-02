// src/theme/colors.ts

export const lightColors = {
  // ── Brand ─────────────────────────────────────────────────
  primary: '#00C6A2',
  primaryDark: '#009E82',
  primaryLight: '#E0FAF5',

  // ── Semantic backgrounds ───────────────────────────────────
  background: '#FFFFFF',
  backgroundSecondary: '#F6F8FB',
  surface: '#FFFFFF',
  surfaceElevated: '#F0F4FA',
  glassSurface: 'rgba(255, 255, 255, 0.78)',
  glassSurfaceStrong: 'rgba(255, 255, 255, 0.88)',
  glassBorder: 'rgba(0, 198, 162, 0.16)',

  // ── Text ──────────────────────────────────────────────────
  textPrimary: '#1A1F36',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  textInverse: '#FFFFFF',
  textLink: '#00C6A2',
  textError: '#E53E3E',
  textSuccess: '#10B981',

  // ── Input ─────────────────────────────────────────────────
  inputBg: '#F4F6F8',
  inputBorder: '#E2E8F0',
  inputFocusBorder: '#00C6A2',
  inputPlaceholder: '#9CA3AF',

  // ── Borders / Dividers ────────────────────────────────────
  border: '#E2E8F0',
  divider: '#F1F5F9',

  // ── Status ────────────────────────────────────────────────
  error: '#E53E3E',
  errorLight: '#FEF2F2',
  success: '#10B981',
  successLight: '#ECFDF5',
  warning: '#F59E0B',
  warningLight: '#FFFBEB',
  info: '#3B82F6',
  infoLight: '#EFF6FF',
  purpleLight: '#F3E8FF',

  // ── Brand accents ─────────────────────────────────────────
  coral: '#FF8278',
  coralLight: '#FFE9E5',

  // ── Medals ─────────────────────────────────────────────────
  gold: '#FFD700',
  silver: '#C0C0C0',
  bronze: '#CD7F32',

  // ── Misc ──────────────────────────────────────────────────
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0,0,0,0.45)',
  whiteOverlay12: 'rgba(255,255,255,0.12)',
  whiteOverlay17: 'rgba(255,255,255,0.17)',
  whiteOverlay18: 'rgba(255,255,255,0.18)',
  whiteOverlay20: 'rgba(255,255,255,0.20)',
  whiteOverlay35: 'rgba(255,255,255,0.35)',
  whiteOverlay65: 'rgba(255,255,255,0.65)',
  whiteOverlay90: 'rgba(255,255,255,0.9)',

  // ── Connected Watch & Health Metrics ────────────────────────
  watchBluetoothBadgeBg: '#FFFFFF',
  watchBluetoothIcon: '#2563EB',
  watchBatteryBg: '#ECFDF5',
  watchBatteryBar: '#059669',
  watchBatteryText: '#059669',
  watchStatusConnected: '#10B981',
  watchStatusConnecting: '#D97706',
  watchStatusDisconnected: '#64748B',
  watchForgetBorder: '#E2E8F0',
  watchForgetText: '#94A3B8',

  metricStepsBg: '#F0FDFA',
  metricStepsBorder: '#CCFBF1',
  metricStepsIconBg: '#CCFBF1',
  metricStepsIcon: '#0D9488',
  metricStepsProgressBg: '#CCFBF1',
  metricStepsProgressFill: '#0D9488',
  metricStepsText: '#0F172A',
  metricStepsUnit: '#94A3B8',
  metricStepsCaption: '#0D9488',

  metricHeartBg: '#FFF1F2',
  metricHeartBorder: '#FFE4E6',
  metricHeartIconBg: '#FFE4E6',
  metricHeartIcon: '#E11D48',
  metricHeartText: '#E11D48',
  metricHeartWave: '#FB7185',
  metricHeartCaption: '#FB7185',

  metricEnergyBg: '#FFFBEB',
  metricEnergyBorder: '#FEF3C7',
  metricEnergyIconBg: '#FEF3C7',
  metricEnergyIcon: '#D97706',
  metricEnergyText: '#D97706',
  metricEnergyCaption: '#D97706',

  metricDistanceBg: '#F5F3FF',
  metricDistanceBorder: '#EDE9FE',
  metricDistanceIconBg: '#EDE9FE',
  metricDistanceIcon: '#7C3AED',
  metricDistanceText: '#4338CA',
  metricDistanceUnit: '#4F46E5',
  metricDistanceBadgeBg: '#EDE9FE',
  metricDistanceBadgeText: '#4338CA',
  metricDistanceGpsText: '#64748B',

  watchSyncButtonBg: '#0D9488',
  watchSyncButtonText: '#FFFFFF',
  watchLastSyncText: '#94A3B8',

  // ── Gradient stops ────────────────────────────────────────
  gradientStart: '#00D2AA',
  gradientMid: '#0099CC',
  gradientEnd: '#5B6BF5',
};

export const darkColors = {
  // ── Brand ─────────────────────────────────────────────────
  primary: '#00C6A2',
  primaryDark: '#009E82',
  primaryLight: '#003D34',

  // ── Semantic backgrounds ───────────────────────────────────
  background: '#0D1117',
  backgroundSecondary: '#161B22',
  surface: '#161B22',
  surfaceElevated: '#21262D',
  glassSurface: 'rgba(255, 255, 255, 0.08)',
  glassSurfaceStrong: 'rgba(255, 255, 255, 0.12)',
  glassBorder: 'rgba(255, 255, 255, 0.16)',

  // ── Text ──────────────────────────────────────────────────
  textPrimary: '#E6EDF3',
  textSecondary: '#8B949E',
  textTertiary: '#6E7681',
  textInverse: '#0D1117',
  textLink: '#00C6A2',
  textError: '#F87171',
  textSuccess: '#34D399',

  // ── Input ─────────────────────────────────────────────────
  inputBg: '#21262D',
  inputBorder: '#30363D',
  inputFocusBorder: '#00C6A2',
  inputPlaceholder: '#6E7681',

  // ── Borders / Dividers ────────────────────────────────────
  border: '#30363D',
  divider: '#21262D',

  // ── Status ────────────────────────────────────────────────
  error: '#F87171',
  errorLight: '#2D0A0A',
  success: '#34D399',
  successLight: '#0A2D1F',
  warning: '#FBBF24',
  warningLight: '#2D1F0A',
  info: '#60A5FA',
  infoLight: '#0A1A2D',
  purpleLight: '#2D1A47',

  // ── Brand accents ─────────────────────────────────────────
  coral: '#FF8278',
  coralLight: '#FFE9E5',

  // ── Medals ─────────────────────────────────────────────────
  gold: '#FFD700',
  silver: '#C0C0C0',
  bronze: '#CD7F32',

  // ── Misc ──────────────────────────────────────────────────
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0,0,0,0.6)',
  whiteOverlay12: 'rgba(255,255,255,0.12)',
  whiteOverlay17: 'rgba(255,255,255,0.17)',
  whiteOverlay18: 'rgba(255,255,255,0.18)',
  whiteOverlay20: 'rgba(255,255,255,0.20)',
  whiteOverlay35: 'rgba(255,255,255,0.35)',
  whiteOverlay65: 'rgba(255,255,255,0.65)',
  whiteOverlay90: 'rgba(255,255,255,0.9)',

  // ── Connected Watch & Health Metrics ────────────────────────
  watchBluetoothBadgeBg: '#21262D',
  watchBluetoothIcon: '#60A5FA',
  watchBatteryBg: '#0A2D1F',
  watchBatteryBar: '#34D399',
  watchBatteryText: '#34D399',
  watchStatusConnected: '#34D399',
  watchStatusConnecting: '#FBBF24',
  watchStatusDisconnected: '#8B949E',
  watchForgetBorder: '#30363D',
  watchForgetText: '#8B949E',

  metricStepsBg: '#0D2826',
  metricStepsBorder: '#134E4A',
  metricStepsIconBg: '#134E4A',
  metricStepsIcon: '#2DD4BF',
  metricStepsProgressBg: '#134E4A',
  metricStepsProgressFill: '#2DD4BF',
  metricStepsText: '#E6EDF3',
  metricStepsUnit: '#8B949E',
  metricStepsCaption: '#2DD4BF',

  metricHeartBg: '#2D151B',
  metricHeartBorder: '#4C1D24',
  metricHeartIconBg: '#4C1D24',
  metricHeartIcon: '#FB7185',
  metricHeartText: '#FB7185',
  metricHeartWave: '#F43F5E',
  metricHeartCaption: '#FB7185',

  metricEnergyBg: '#2E220D',
  metricEnergyBorder: '#452F0D',
  metricEnergyIconBg: '#452F0D',
  metricEnergyIcon: '#FBBF24',
  metricEnergyText: '#FBBF24',
  metricEnergyCaption: '#FBBF24',

  metricDistanceBg: '#201A38',
  metricDistanceBorder: '#35255E',
  metricDistanceIconBg: '#35255E',
  metricDistanceIcon: '#A78BFA',
  metricDistanceText: '#A78BFA',
  metricDistanceUnit: '#C4B5FD',
  metricDistanceBadgeBg: '#35255E',
  metricDistanceBadgeText: '#C4B5FD',
  metricDistanceGpsText: '#8B949E',

  watchSyncButtonBg: '#0D9488',
  watchSyncButtonText: '#FFFFFF',
  watchLastSyncText: '#8B949E',

  // ── Gradient stops ────────────────────────────────────────
  gradientStart: '#00D2AA',
  gradientMid: '#0099CC',
  gradientEnd: '#5B6BF5',
};

export type AppColors = typeof lightColors;
