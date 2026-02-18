import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';

export interface ImageService {
  pickFromLibrary(): Promise<string | null>;
  takePhoto(): Promise<string | null>;
  processImage(uri: string, options?: ProcessImageOptions): Promise<string>;
}

export interface ProcessImageOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
}

const DEFAULT_OPTIONS: ProcessImageOptions = {
  maxWidth: 1200,
  maxHeight: 1200,
  quality: 0.8,
};

class ImageServiceImpl implements ImageService {
  async pickFromLibrary(): Promise<string | null> {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      return null;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 1,
    });

    if (result.canceled || !result.assets[0]) {
      return null;
    }

    return result.assets[0].uri;
  }

  async takePhoto(): Promise<string | null> {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      return null;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [3, 4],
      quality: 1,
    });

    if (result.canceled || !result.assets[0]) {
      return null;
    }

    return result.assets[0].uri;
  }

  async processImage(
    uri: string,
    options: ProcessImageOptions = DEFAULT_OPTIONS
  ): Promise<string> {
    const { maxWidth, maxHeight, quality } = { ...DEFAULT_OPTIONS, ...options };

    const result = await ImageManipulator.manipulateAsync(
      uri,
      [{ resize: { width: maxWidth, height: maxHeight } }],
      {
        compress: quality,
        format: ImageManipulator.SaveFormat.JPEG,
      }
    );

    return result.uri;
  }
}

export const imageService = new ImageServiceImpl();
