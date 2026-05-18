export const colors = {
  brand: {
    greenDark: '#006E1C',
    greenLight: '#4CAF50',
    badgeBg: '#B6EDC2',
    badgeText: '#3B6D4B',
    iconCircleBg: '#91F78E',
  },
  background: {
    screen: '#FCF9EF',
    emailSent: '#F2F0E2',
    card: '#F1EEE4',
    input: '#F7F4E9',
    inputWhite: '#FFFFFF',
    profileSelector: '#F6F4E5',
    infoCard: '#F6F4E5',
    infoIcon: '#E5E3D4',
  },
  text: {
    dark: '#1C1C16',
    heading: '#1C1C13',
    medium: '#49473B',
    label: '#3F4A3C',
    placeholder: '#6F7A6B',
    link: '#006E1C',
    muted: 'rgba(111, 122, 107, 0.6)',
    body: '#414941',
  },
  border: {
    separator: '#DFDDD1',
  },
  white: '#FFFFFF',
  primary: {
    dark: '#1E5631',
    main: '#4CAF50',
    light: '#A8D5BA',
  },
  secondary: {
    accent: '#F9C80E',
    background: '#FCF9EF',
  },
  neutral: {
    textDark: '#333333',
    textLight: '#FFFFFF',
    border: '#DFDDD1',
  },
  status: {
    success: '#3FA34D',
    warning: '#ECA400',
    error: '#C62828',
    info: '#1565C0',
  },
  contrast: {
    high: '#0E2A16',
    medium: '#547C5C',
    low: '#DCE5D6',
  },
} as const;

export type Colors = typeof colors;
