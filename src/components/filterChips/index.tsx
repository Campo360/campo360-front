import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import { FilterChipsProps } from '../types/globalTypes'
import { styles } from './styles'

export function FilterChips({
  chips,
  value,
  onChange,
  label,
  scrollable = false
}: FilterChipsProps) {
  const renderChips = () =>
    chips.map((chip) => {
      const active = value === chip.key;
      return (
        <TouchableOpacity
          key={chip.key}
          style={[styles.chip, !scrollable && styles.chipFlex, active && styles.chipActive]}
          onPress={() => onChange(chip.key)}
          activeOpacity={0.7}
        >
          <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
            {chip.label}
          </Text>
        </TouchableOpacity>
      );
    });

  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}
      {scrollable ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {renderChips()}
        </ScrollView>
      ) : (
        <View style={styles.row}>{renderChips()}</View>
      )}
    </View>
  );
}