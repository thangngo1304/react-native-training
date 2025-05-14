import { IMAGE_SERVICE_KEY } from "@/constants";
import * as FileSystem from "expo-file-system";

const IMGBB_API = "https://api.imgbb.com/1/upload";
const API_KEY = IMAGE_SERVICE_KEY;

export const uploadImageToImgBB = async (localUri: string) => {
  const base64Img = await FileSystem.readAsStringAsync(localUri, {
    encoding: FileSystem.EncodingType.Base64,
  });

  const formData = new FormData();
  formData.append("key", API_KEY || "");
  formData.append("image", base64Img);

  const response = await fetch(IMGBB_API, {
    method: "POST",
    body: formData,
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error("Upload failed");
  }

  return result.data.url;
};
