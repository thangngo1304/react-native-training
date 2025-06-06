import * as ImagePicker from 'expo-image-picker';

export const requestPermissions = async () => {
  const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
  const mediaLibraryPermission =
    await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (
    cameraPermission.status !== 'granted' ||
    mediaLibraryPermission.status !== 'granted'
  ) {
    alert('Permission to access camera and media library is required!');
    return false;
  }

  return true;
};
