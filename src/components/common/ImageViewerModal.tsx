import React, { memo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppIcon from '../../assets/appicon/AppIcon';
import { useTheme } from '../../theme/useTheme';
import AppText from './AppText';

export interface ImageViewerModalProps {
  visible: boolean;
  imageUrl: string | null | undefined;
  title?: string;
  subtitle?: string;
  onClose: () => void;
}

const ImageViewerModal: React.FC<ImageViewerModalProps> = ({
  visible,
  imageUrl,
  title,
  subtitle,
  onClose,
}) => {
  const { theme } = useTheme();
  const { colors, spacing, radius } = theme;
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(true);

  if (!imageUrl) {
    return null;
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close image preview"
        />

        {/* Top Header */}
        <View
          style={[
            styles.header,
            {
              paddingTop: Math.max(insets.top, spacing.md) + spacing.xs,
              paddingHorizontal: spacing.base,
            },
          ]}
        >
          <View style={styles.headerTextWrap}>
            {title ? (
              <AppText variant="subtitle1" color="white" bold numberOfLines={1}>
                {title}
              </AppText>
            ) : null}
            {subtitle ? (
              <AppText
                variant="caption"
                style={{ color: 'rgba(255,255,255,0.72)' }}
                numberOfLines={1}
              >
                {subtitle}
              </AppText>
            ) : null}
          </View>

          <Pressable
            onPress={onClose}
            hitSlop={10}
            style={[
              styles.closeButton,
              { borderRadius: radius.full },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <AppIcon name="X" size={20} color="#FFFFFF" />
          </Pressable>
        </View>

        {/* Full Image */}
        <View style={styles.imageContainer} pointerEvents="box-none">
          {loading ? (
            <ActivityIndicator
              size="large"
              color={colors.primary}
              style={styles.loader}
            />
          ) : null}
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode="contain"
            onLoadStart={() => setLoading(true)}
            onLoadEnd={() => setLoading(false)}
            onError={() => setLoading(false)}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(4, 10, 14, 0.94)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    zIndex: 10,
  },
  headerTextWrap: {
    flex: 1,
    gap: 2,
  },
  closeButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingBottom: 32,
  },
  loader: {
    position: 'absolute',
    zIndex: 2,
  },
  image: {
    width: '100%',
    height: '86%',
  },
});

export default memo(ImageViewerModal);
