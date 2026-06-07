import { launchImageLibraryAsync, requestMediaLibraryPermissionsAsync } from 'expo-image-picker'

export async function pickImage(): Promise<string | null> {
  const { status } = await requestMediaLibraryPermissionsAsync();
  if (status !== 'granted') return null;

  const result = await launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    quality: 0.8,
  });

  if (result.canceled || !result.assets[0]) return null;
  return result.assets[0].uri;
}

export function appendImageToFormData(formData: FormData, uri: string, field = 'image', fileName = 'image.jpg') {
  formData.append(field, { uri, type: 'image/jpeg', name: fileName } as any);
}