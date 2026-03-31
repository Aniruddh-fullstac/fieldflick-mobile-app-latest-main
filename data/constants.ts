// export const BASE_URL = "http://fieldflicks-dev.eba-knfhz6fx.ap-south-1.elasticbeanstalk.com";
export const BASE_URL =
  process.env.EXPO_PUBLIC_BASE_URL ?? "https://d1uqp5chv133l2.cloudfront.net";
// export const BASE_URL = "https://c2dd0bc6d47d.ngrok-free.app";

export const GOOGLE_WEB_CLIENT_ID =
  process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ??
  "350089393900-28gotib243itoj4tlt1tmklcoctjisoa.apps.googleusercontent.com";
export const RECORDING_KEY = "recordingStartData";
export const TIME_LEFT_KEY = "recordingTimeLeft";
export const TIME_TURF_NAME = "turfName";
export const TIME_GROUNDLOCATION = "groundLocation";
export const RECORDING_CAMERA_ID = "recordingCameraID";
export const TIME_TOTAL = "totalTime";
export const TURF_ID = "turfId";

export const TOKEN_KEY = 'fcmToken';

// Mux API Credentials
export const MUX_TOKEN_ID =
  process.env.EXPO_PUBLIC_MUX_TOKEN_ID ?? "efca5899-c144-49d0-94c1-58ce78bf0e67";
export const MUX_TOKEN_SECRET =
  process.env.EXPO_PUBLIC_MUX_TOKEN_SECRET ??
  "vJtihoRHmdjLMl8HjctQC9p7exv4R2wf4GSUlmG0G8FBb0+xm16IXxnk86A211A1bbSWerH8F6y";