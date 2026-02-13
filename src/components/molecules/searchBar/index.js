import React, { useCallback, useState } from 'react';
import { TextInput, View } from 'react-native';
import { COLORS, STRINGS } from '../../../constants';
import styles from './styles';

const SearchBar = ({
  onSearch,
  placeholder = STRINGS.SEARCH_PLACEHOLDER,
  ...props
}) => {
  const [value, setValue] = useState('');

  const handleChangeText = useCallback(
    text => {
      setValue(text);
      onSearch?.(text);
    },
    [onSearch],
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={handleChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.BLACK}
        autoCapitalize="none"
        autoCorrect={false}
        {...props}
      />
    </View>
  );
};

export default React.memo(SearchBar);
