import { IMAGE_SERVICE_KEY } from "@/constants";
import * as FileSystem from "expo-file-system";

const IMGBB_API = "https://api.imgbb.com/1/upload";
const API_KEY = IMAGE_SERVICE_KEY;

export const uploadImageToImgBB = async (localUri: string): Promise<string> => {
  try {
    const base64 = await FileSystem.readAsStringAsync(localUri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    const body = new URLSearchParams();
    body.append("key", API_KEY || "");
    body.append("image", base64);

    const response = await fetch(IMGBB_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.error?.message || "Upload failed");
    }

    return result.data.url;
  } catch (error) {
    console.error("Upload to ImgBB failed:", error);
    throw error;
  }
};
