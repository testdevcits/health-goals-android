import {
  Settings,
  Watch,
  Gift,
  LockKeyhole,
  ChartNoAxesColumn,
  CircleHelp,
} from 'lucide-react-native';
import type { AppColors } from '../../../theme/colors';

export type ProfileMenuItem = {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
};

export const getProfileMenuItems = (colors: AppColors): ProfileMenuItem[] => [
  {
    id: 'settings',
    title: 'Settings',
    subtitle: 'Appearance, notifications & tracking',
    icon: <Settings size={18} color={colors.primary} />,
  },
  {
    id: 'devices',
    title: 'Connected Devices',
    subtitle: 'Smartwatch & Health Connect sync',
    icon: <Watch size={18} color={colors.primary} />,
  },
  {
    id: 'rewards',
    title: 'Rewards & Redemption',
    subtitle: 'Claim perks with your earned points',
    icon: <Gift size={18} color={colors.primary} />,
  },
  {
    id: 'privacy',
    title: 'Privacy & Permissions',
    subtitle: 'Manage visibility & data access',
    icon: <LockKeyhole size={18} color={colors.primary} />,
  },
  {
    id: 'reports',
    title: 'Health Reports',
    subtitle: 'Weekly summaries & activity logs',
    icon: <ChartNoAxesColumn size={18} color={colors.primary} />,
  },
  {
    id: 'support',
    title: 'Help & Support',
    subtitle: 'AI assistant, FAQs & contact us',
    icon: <CircleHelp size={18} color={colors.primary} />,
  },
];
