const PRODUCTION_URL = 'https://legacy.vercel.app';  // ← your actual Vercel URL
 
// 🔧 Local dev only (same WiFi, change to your PC's IP)
const LOCAL_IP  = '192.168.1.5';
const DEV_URL   = `http://${LOCAL_IP}:5000`;
 
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ??
  (__DEV__ ? DEV_URL : PRODUCTION_URL);