import { Text, TouchableOpacity } from "react-native"
import { SelectFieldProps } from "../types/globalTypes"
import { styles } from "./styles"
import SelectExpandMoreIcon from '@icons/select-expand-more.svg'

export function SelectField({
  value,
  placeholder,
  onPress,
  hasError
}: SelectFieldProps) {
  return (
    <TouchableOpacity
      style={[styles.field, hasError && styles.fieldError]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.fieldText, !value && styles.fieldPlaceholder]}>
        {value || placeholder}
      </Text>
      <SelectExpandMoreIcon width={18} height={18} color="#9E9E8D" />
    </TouchableOpacity>
  );
}