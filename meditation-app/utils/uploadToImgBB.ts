import { IMAGE_SERVICE_KEY } from "@/constants";
import * as FileSystem from "expo-file-system";

const IMGBB_API = "https://api.imgbb.com/1/upload";
const API_KEY = IMAGE_SERVICE_KEY;

export const uploadImageToImgBB = async (localUri: string): Promise<string> => {
  try {
    console.log("Reading image as base64 from URI:", localUri);
    const base64 = await FileSystem.readAsStringAsync(localUri, {
      encoding: FileSystem.EncodingType.Base64,
    });
    console.log("Base64 string length:", base64.length);

    const body = new URLSearchParams();
    console.log("ImgBB API KEY:", API_KEY);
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
    console.log("ImgBB upload result:", result);

    if (!result.success) {
      throw new Error(result.error?.message || "Upload failed");
    }

    return result.data.url;
  } catch (error) {
    console.error("Upload to ImgBB failed:", error);
    throw error;
  }
};
