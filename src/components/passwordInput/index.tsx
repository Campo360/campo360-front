import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import type { PasswordInputProps } from '../types/globalTypes'
import { useState } from 'react'
import { colors } from '../../styles/colors'
import { styles } from './styles'
import GlobalVisibilityOffIcon from '@icons/global-visibility-off.svg'
import GlobalVisibilityIcon from '@icons/global-visibility.svg'

export function PasswordInput({
  label = 'SENHA',
  placeholder = '••••••••••••••',
  value,
  onChangeText,
  inputBackground,
  error,
}: PasswordInputProps) {
  const [secure, setSecure] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.inputWrapper,
          { backgroundColor: inputBackground || colors.background.input },
          error ? styles.inputError : null,
        ]}
      >
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.text.placeholder}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secure}
          autoCapitalize="none"
        />
        <TouchableOpacity
          onPress={() => setSecure(!secure)}
          style={styles.eyeButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          {secure
            ? <GlobalVisibilityOffIcon width={18} height={18} color={colors.text.placeholder} />
            : <GlobalVisibilityIcon width={18} height={18} color={colors.text.placeholder} />
          }
        </TouchableOpacity>
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}