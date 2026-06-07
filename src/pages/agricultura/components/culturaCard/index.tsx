import { computeProgress, getCultureStatusInfo, getHarvestInfo } from "@/utils/general"
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { formatHarvestDateDisplay } from "@/utils/formatters"
import { RootStackParamList } from "@/components/tabBar/types/tabBarTypes"
import { useHarvestCultura } from "../../hooks/useHarvestCultura"
import { CULTURE_TYPE_ICON } from "@/constants/agricultura"
import { useNavigation } from "@react-navigation/native"
import { useState } from "react"
import { Culture } from "../../types/agriculturaTypes"
import { styles } from "./styles"
import AgroPottedPlantIcon from '@icons/agro-potted-plant.svg'
import GlobalEditIcon from '@icons/global-edit.svg'

export function CulturaCard({ culture }: { culture: Culture }) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [confirming, setConfirming] = useState(false);
  const { mutate: harvest, isPending } = useHarvestCultura();

  const progress = computeProgress(culture);
  const { label: harvestLabel, isOverdue, isToday } = getHarvestInfo(culture.estimatedHarvestDate);
  const status = getCultureStatusInfo(culture, progress, isOverdue, isToday);
  const IconComponent = culture.cultureType ? CULTURE_TYPE_ICON[culture.cultureType] : AgroPottedPlantIcon;

  const isColhida = culture.status === 'colhida';
  const showHarvestButton = (isToday || isOverdue) && !isColhida;

  return (
    <View style={[styles.cultureCard, { borderLeftColor: status.borderColor }]}>
      <View style={styles.cultureCardTop}>
        <View style={[styles.cultureIconBg, isColhida && { backgroundColor: '#DBEAFE' }]}>
          <IconComponent width={24} height={24} color={isColhida ? '#1D4ED8' : '#003E1C'} />
        </View>
        <View style={styles.cultureInfo}>
          <Text style={styles.cultureName}>{culture.cultureName}</Text>
          <View style={[styles.cultureBadge, { backgroundColor: status.badgeBg, borderColor: status.badgeBorder }]}>
            <Text style={[styles.cultureBadgeText, { color: status.badgeText }]}>{status.label}</Text>
          </View>
        </View>
        {!isColhida && (
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => navigation.navigate('EditarCultura', { cultureId: culture.id })}
            activeOpacity={0.6}
          >
            <GlobalEditIcon width={18} height={18} color="#9E9E8D" />
          </TouchableOpacity>
        )}
      </View>

      {isColhida ? (
        <>
          <View style={styles.cultureBottom}>
            <Text style={[styles.harvestDate, { color: '#1D4ED8' }]}>
              {culture.harvestDate ? `Colheita realizada: ${formatHarvestDateDisplay(culture.harvestDate)}` : 'Colheita realizada'}
            </Text>
            <Text style={[styles.culturePercent, { color: '#1D4ED8' }]}>100%</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: '100%', backgroundColor: '#3B82F6' }]} />
          </View>
        </>
      ) : showHarvestButton ? (
        <>
          <View style={styles.cultureBottom}>
            <Text style={[styles.harvestDate, isOverdue && { color: '#D32F2F' }]}>{harvestLabel}</Text>
          </View>
          {confirming ? (
            <View style={styles.harvestConfirm}>
              <Text style={styles.harvestConfirmText}>Deseja mesmo registrar essa colheita?</Text>
              <TouchableOpacity
                style={styles.harvestConfirmButton}
                onPress={() => harvest(culture.id, { onSuccess: () => setConfirming(false) })}
                disabled={isPending}
                activeOpacity={0.85}
              >
                {isPending ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.harvestConfirmButtonText}>Registrar</Text>
                )}
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.harvestButton}
              onPress={() => setConfirming(true)}
              activeOpacity={0.8}
            >
              <Text style={styles.harvestButtonText}>Registrar Colheita</Text>
            </TouchableOpacity>
          )}
        </>
      ) : (
        <>
          <View style={styles.cultureBottom}>
            <Text style={[styles.harvestDate, isOverdue && { color: '#D32F2F' }]}>{harvestLabel}</Text>
            <Text style={[styles.culturePercent, { color: status.percentColor }]}>{progress}%</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progress}%` as any, backgroundColor: status.progressColor }]} />
          </View>
        </>
      )}
    </View>
  );
}