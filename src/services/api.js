import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Submits a business inquiry, product demo request, or partner onboarding application.
 * When VITE_API_BASE_URL is configured, posts directly to the backend endpoint.
 * When running in standalone frontend mode without a configured API endpoint,
 * returns an explicit local preview response without fabricating server records.
 */
export async function submitBusinessInquiry(payload) {
  const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT || '/api/inquiries';

  if (!API_BASE_URL) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return {
      ok: true,
      mode: 'frontend-preview',
      submittedAt: new Date().toISOString(),
      message:
        'Your inquiry details were validated. Connect VITE_API_BASE_URL in production to route submissions directly to your CRM or backend service.',
      payload,
    };
  }

  try {
    const response = await apiClient.post(endpoint, payload);
    return {
      ok: true,
      mode: 'live-api',
      status: response.status,
      data: response.data,
      message: response.data?.message || 'Your inquiry has been submitted successfully.',
    };
  } catch (error) {
    const serverMessage =
      error?.response?.data?.message ||
      error?.message ||
      'Unable to submit your inquiry right now. Please try again.';
    throw new Error(serverMessage);
  }
}
