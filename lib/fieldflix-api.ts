import axiosInstance from '@/utils/axiosInstance';
import axios from 'axios';

/** Readable message from Nest/axios errors (400 body is often lost on `Error.message`). */
export function getFieldflixApiErrorMessage(e: unknown, fallback: string): string {
  if (axios.isAxiosError(e)) {
    const data = e.response?.data as { message?: string | string[] } | undefined;
    if (data?.message != null) {
      return Array.isArray(data.message) ? data.message.join('\n') : String(data.message);
    }
    if (e.response?.status && e.message) {
      return `${e.message}${e.response.data ? ` — ${JSON.stringify(e.response.data)}` : ''}`;
    }
  }
  if (e instanceof Error) return e.message;
  return fallback;
}

/** E.164 without + for MSG91-style APIs (e.g. 9198xxxxxxxx) */
export function normalizeMobile(raw: string): string {
  const d = raw.replace(/\D/g, '');
  if (d.length === 10) return `91${d}`;
  return d;
}

export async function sendOtp(mobile: string) {
  const m = normalizeMobile(mobile);
  const { data } = await axiosInstance.post<{ message: string }>('/auth/send-otp', {
    mobile: m,
  });
  return data;
}

export type VerifyOtpResponse = {
  token: string;
  isFirstTimeLogin: boolean;
  name: string | null;
  phone_number: string;
  profile_image_path: string | null;
};

export async function verifyOtp(mobile: string, otp: string) {
  const m = normalizeMobile(mobile);
  const { data } = await axiosInstance.post<VerifyOtpResponse>('/auth/verify-otp', {
    mobile: m,
    otp: otp.trim(),
  });
  return data;
}

export async function getNotificationCount() {
  const { data } = await axiosInstance.get<{ count?: number } | number>(
    '/notification/user/count',
  );
  return typeof data === 'number' ? data : data?.count ?? 0;
}

export async function getMyRecordings() {
  const { data } = await axiosInstance.get<unknown[]>('/recording/my-recordings');
  return data;
}

export async function getSharedWithMe() {
  const { data } = await axiosInstance.get<unknown[]>('/recording/shared-with-me');
  return data;
}

export async function getTurfsPage(page = 1, limit = 30) {
  const { data } = await axiosInstance.get('/turfs', {
    params: { page, limit },
  });
  return data as { items?: unknown[]; meta?: unknown };
}

export async function getUser(userId: string) {
  const { data } = await axiosInstance.get(`/users/${userId}`);
  return data;
}

export async function patchUser(body: Record<string, unknown>) {
  const { data } = await axiosInstance.patch('/users', body);
  return data;
}

export async function getNotifications(page = 1) {
  const { data } = await axiosInstance.get('/notification', {
    params: { page },
  });
  return data;
}
