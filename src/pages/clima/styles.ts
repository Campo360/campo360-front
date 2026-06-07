import { StyleSheet } from 'react-native'
import { fonts } from '../../styles/fonts'

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FCF9EF',
  },
  scroll: {
    paddingBottom: 40,
  },

  // ── No location ─────────────────────────────────────────
  noLocationContainer: {
    marginHorizontal: 22,
    marginTop: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  noLocationText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#414941',
    textAlign: 'center',
    lineHeight: 22,
  },

  // ── Error ────────────────────────────────────────────────
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  errorText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#6F7A6B',
    textAlign: 'center',
    marginHorizontal: 22,
    marginTop: 24,
  },

  // ── Main weather card ────────────────────────────────────
  mainCard: {
    marginHorizontal: 22,
    marginTop: 8,
    backgroundColor: '#1E5631',
    borderRadius: 20,
    padding: 24,
  },
  mainCardTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
    paddingRight: 12,
  },
  locationText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 16,
    color: 'rgba(255,255,255,0.75)',
    flexShrink: 1,
  },
  weatherIconBox: {
    width: 60,
    height: 60,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainTemp: {
    fontFamily: fonts.manrope.bold,
    fontSize: 48,
    color: '#FFFFFF',
    lineHeight: 54,
    marginTop: -24
  },
  mainCondition: {
    fontFamily: fonts.workSans.regular,
    fontSize: 16,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 2,
  },
  mainCardDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: 14,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metricCol: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  metricSep: {
    width: 1,
    height: 36,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  metricLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  metricValue: {
    fontFamily: fonts.manrope.bold,
    fontSize: 16,
    color: '#FFFFFF',
  },

  // ── Alert card ───────────────────────────────────────────
  alertCard: {
    marginHorizontal: 22,
    marginTop: 16,
    backgroundColor: '#F9C80E',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  alertIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#7A5000',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  alertText: {
    fontFamily: fonts.workSans.semiBold,
    fontSize: 14,
    color: '#3A2800',
    lineHeight: 22,
    flex: 1,
  },

  // ── Forecast ─────────────────────────────────────────────
  forecastSection: {
    marginHorizontal: 22,
    marginTop: 28,
    gap: 12,
  },
  forecastHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 4,
  },
  forecastTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 20,
    color: '#1C1C13',
  },
  forecastBadge: {
    backgroundColor: '#E8F5E9',
    borderRadius: 99,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: -8
  },
  forecastBadgeText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 10,
    color: '#2E7D32',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  forecastRow: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  forecastDay: {
    fontFamily: fonts.manrope.bold,
    fontSize: 15,
    color: '#1C1C13',
    width: 40,
  },
  forecastIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  forecastSpacer: {
    flex: 1,
  },
  forecastTemps: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  forecastTempMax: {
    fontFamily: fonts.manrope.bold,
    fontSize: 16,
    color: '#1C1C13',
  },
  forecastTempMin: {
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#9E9E8D',
  },
});