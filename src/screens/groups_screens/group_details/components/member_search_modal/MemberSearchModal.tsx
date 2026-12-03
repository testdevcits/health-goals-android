import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { AppInput, AppText } from '../../../../../components';
import { useTheme } from '../../../../../theme/useTheme';
import { spacing } from '../../../../../theme/spacing';
import { radius } from '../../../../../theme/radius';
import type { GroupUserSearchResult } from '../../useGroupDetail';
import AppIcon from '../../../../../assets/appicon/AppIcon';

interface MemberSearchModalProps {
  visible: boolean;
  onClose: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  loading: boolean;
  searchResults: GroupUserSearchResult[];
  onSelectUser: (user: GroupUserSearchResult) => void;
}

export const MemberSearchModal: React.FC<MemberSearchModalProps> = ({
  visible,
  onClose,
  searchQuery,
  onSearchChange,
  loading,
  searchResults,
  onSelectUser,
}) => {
  const { theme } = useTheme();
  const { colors } = theme;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityLabel="Close member search"
        />
        <View style={[styles.modalSheet, { backgroundColor: colors.surface }]}>
          {/* Header with Title and Cancel Close Icon */}
          <View style={styles.header}>
            <AppText variant="h3" bold>
              Add a group member
            </AppText>
            <Pressable
              onPress={onClose}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Cancel"
              style={[
                styles.closeButton,
                { backgroundColor: colors.backgroundSecondary },
              ]}
            >
              <AppIcon name="X" size={18} color={colors.textSecondary} />
            </Pressable>
          </View>

          <AppInput
            value={searchQuery}
            onChangeText={onSearchChange}
            placeholder="Search by name or public ID"
            autoCapitalize="none"
            leftIcon={
              <AppIcon name="Search" size={18} color={colors.textTertiary} />
            }
            rightIcon={
              searchQuery.length > 0 ? (
                <Pressable
                  onPress={() => onSearchChange('')}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                >
                  <AppIcon
                    name="XCircle"
                    size={18}
                    color={colors.textTertiary}
                  />
                </Pressable>
              ) : undefined
            }
          />

          {loading ? (
            <View style={styles.loaderContainer}>
              <ActivityIndicator size="small" color={colors.primary} />
            </View>
          ) : null}

          <FlatList
            data={searchResults}
            keyExtractor={item => item?.id}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item: user }) => (
              <Pressable
                onPress={() => onSelectUser(user)}
                style={[styles.userRow, { borderBottomColor: colors.border }]}
                accessibilityRole="button"
              >
                <View
                  style={[
                    styles.avatarPlaceholder,
                    { backgroundColor: colors.primaryLight },
                  ]}
                >
                  <AppIcon name="User" size={18} color={colors.primary} />
                </View>
                <View style={styles.userInfo}>
                  <AppText variant="subtitle2" bold>
                    {user.name}
                  </AppText>
                  <AppText variant="caption" secondary>
                    {user.publicId}
                  </AppText>
                </View>
              </Pressable>
            )}
            ListEmptyComponent={
              searchQuery.trim().length >= 2 && !loading ? (
                <AppText variant="body2" secondary style={styles.emptyText}>
                  No matching users found.
                </AppText>
              ) : null
            }
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  modalSheet: {
    height: '50%',
    maxHeight: '75%',
    padding: spacing.xl,
    borderTopLeftRadius: radius.xxl,
    borderTopRightRadius: radius.xxl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  closeButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
  },
  loaderContainer: {
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  avatarPlaceholder: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: {
    flex: 1,
  },
  emptyText: {
    paddingVertical: 16,
    textAlign: 'center',
  },
});
