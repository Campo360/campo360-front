import { formatMonthYear, formatDaysUntilMaintenance } from '@/utils/formatters'
import { Text, Image, TouchableOpacity, View } from 'react-native'
import { MaquinarioCardProps } from '../../types/maquinariosTypes'
import { STATUS_INFO } from '@/constants/maquinario'
import { TYPE_LABEL } from '@/enum/maquinario'
import { styles } from './styles'
import PecChevronRightIcon from '@icons/pec-chevron-right.svg'

const NO_IMAGE = require('@assets/no-image.jpg')

export function MaquinarioCard({
  machine,
  onPress
}: MaquinarioCardProps) {
  const status = STATUS_INFO[machine.status]
  const typeLabel = TYPE_LABEL[machine.type]

  const bottomRight = machine.nextMaintenanceDate
    ? formatDaysUntilMaintenance(machine.nextMaintenanceDate)
    : machine.acquisitionDate
      ? formatMonthYear(machine.acquisitionDate)
      : null

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
      <Image
        source={machine.image_url ? { uri: machine.image_url } : NO_IMAGE}
        style={styles.image}
      />

      <View style={styles.info}>
        <View style={styles.topRow}>
          <Text style={styles.typeLabel}>{typeLabel}</Text>
          <View style={[styles.badge, { backgroundColor: status.bg, borderColor: status.border }]}>
            <Text style={[styles.badgeText, { color: status.text }]}>{status.label}</Text>
          </View>
        </View>

        <Text style={styles.name} numberOfLines={1}>{machine.name}</Text>

        <View style={styles.bottomRow}>
          {machine.hoursOfUse != null && (
            <Text style={styles.metric}>{machine.hoursOfUse.toLocaleString('pt-BR')}h</Text>
          )}
          {bottomRight && (
            <Text style={styles.metricSecondary}>{bottomRight}</Text>
          )}
        </View>
      </View>

      <PecChevronRightIcon width={18} height={18} color="#9E9E8D" />
    </TouchableOpacity>
  )
}