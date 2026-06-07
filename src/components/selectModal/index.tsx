import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native'
import { SelectModalProps } from '../types/selectModalTypes'
import { styles } from './styles'
import GlobalCloseIcon from '@icons/global-close.svg'
import SelectCheckIcon from '@icons/select-check.svg'

export function SelectModal({
  visible,
  title,
  options,
  selected,
  onSelect,
  onClose,
  emptyMessage = 'Nenhuma opção disponível.',
}: SelectModalProps) {
  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay} />
      </TouchableWithoutFeedback>

      <View style={styles.sheet}>
        <View style={styles.handle} />

        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          <TouchableOpacity style={styles.closeButton} onPress={onClose} activeOpacity={0.7}>
            <GlobalCloseIcon width={22} height={22} color="#414941" />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {options.length === 0 ? (
            <Text style={styles.emptyText}>{emptyMessage}</Text>
          ) : (
            options.map((option) => (
              <TouchableOpacity
                key={option}
                style={[styles.item, selected === option && styles.itemSelected]}
                onPress={() => { onSelect(option); onClose(); }}
                activeOpacity={0.7}
              >
                <Text style={[styles.itemText, selected === option && styles.itemTextSelected]}>
                  {option}
                </Text>
                {selected === option && (
                  <SelectCheckIcon width={18} height={18} color="#003E1C" />
                )}
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      </View>
    </Modal>
  );
}