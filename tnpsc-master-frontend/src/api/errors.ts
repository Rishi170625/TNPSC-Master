import axios from 'axios';
import type { ApiErrorResponse } from '../types/auth';

export function getErrorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const data = error.response?.data;
    if (data?.details?.length) {
      return data.details.join(' · ');
    }
    if (data?.message) {
      return data.message;
    }
  }
  return fallback;
}
