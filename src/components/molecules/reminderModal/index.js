import React, {useCallback, useState} from 'react';
import {
  Modal,
  View,
  TextInput,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {COLORS, STRINGS} from '../../../constants';
import {validateReminderName} from '../../../utils/reminderValidation';
import styles from './styles';

const ReminderModal = ({visible, onClose, onSubmit}) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = useCallback(() => {
    const {isValid, error: validationError} = validateReminderName(name);
    if (!isValid) {
      setError(validationError);
      return;
    }
    setError('');
    onSubmit?.(name.trim());
    setName('');
    onClose?.();
  }, [name, onSubmit, onClose]);

  const handleClose = useCallback(() => {
    setName('');
    setError('');
    onClose?.();
  }, [onClose]);

  const handleChangeText = useCallback(text => {
    setName(text);
    setError('');
  }, []);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>{STRINGS.REMINDER.MODAL_TITLE}</Text>
          <Text style={styles.subtitle}>
            {STRINGS.REMINDER.MODAL_SUBTITLE}
          </Text>
          <TextInput
            style={[styles.input, error && styles.inputError]}
            value={name}
            onChangeText={handleChangeText}
            placeholder={STRINGS.REMINDER.PLACEHOLDER}
            placeholderTextColor={COLORS.GREY}
            maxLength={51}
            autoCapitalize="words"
          />
          {!!error && <Text style={styles.errorText}>{error}</Text>}
          <View style={styles.buttons}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={handleClose}>
              <Text style={styles.cancelButtonText}>
                {STRINGS.REMINDER.CANCEL}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.submitButton]}
              onPress={handleSubmit}>
              <Text style={styles.submitButtonText}>
                {STRINGS.REMINDER.SUBMIT}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default React.memo(ReminderModal);
