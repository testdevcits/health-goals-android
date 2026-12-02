import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import {
  type AppConfirmButton,
  type AppConfirmOptions,
  subscribeToAppConfirm,
} from '../../utils/appConfirm';
import AppButton from './AppButton';
import ConfirmationModal from './confirmation_modal/ConfirmationModal';

const AppConfirmHost: React.FC = () => {
  const { theme } = useTheme();
  const { colors, spacing } = theme;
  const [options, setOptions] = useState<AppConfirmOptions | null>(null);

  useEffect(() => {
    return subscribeToAppConfirm(next => {
      setOptions(next);
    });
  }, []);

  const closeModal = () => {
    setOptions(null);
  };

  const handleBackdropClose = () => {
    const cancelBtn = options?.buttons?.find(btn => btn.style === 'cancel');
    closeModal();
    cancelBtn?.onPress?.();
  };

  const handleButtonPress = (btn: AppConfirmButton) => {
    closeModal();
    btn.onPress?.();
  };

  const buttons: AppConfirmButton[] = options?.buttons?.length
    ? options.buttons
    : [{ text: 'OK', style: 'default' }];

  const isRow = buttons.length === 2;

  return (
    <ConfirmationModal
      visible={Boolean(options)}
      onClose={handleBackdropClose}
      title={options?.title}
      message={options?.message}
      position="center"
      showCloseButton={false}
    >
      <View
        style={[
          styles.actions,
          isRow ? styles.rowActions : styles.columnActions,
          { gap: spacing.sm, marginTop: spacing.xs },
        ]}
      >
        {buttons.map((btn, index) => {
          const isCancel = btn.style === 'cancel';
          const isDestructive = btn.style === 'destructive';
          return (
            <AppButton
              key={`${btn.text}-${index}`}
              title={btn.text}
              variant={isCancel ? 'outline' : 'primary'}
              onPress={() => handleButtonPress(btn)}
              style={[
                isRow ? styles.flexButton : undefined,
                isDestructive ? { backgroundColor: colors.error } : undefined,
              ]}
            />
          );
        })}
      </View>
    </ConfirmationModal>
  );
};

const styles = StyleSheet.create({
  actions: {
    width: '100%',
  },
  rowActions: {
    flexDirection: 'row',
  },
  columnActions: {
    flexDirection: 'column',
  },
  flexButton: {
    flex: 1,
  },
});

export default AppConfirmHost;
