import { API_BASE_URL } from './config';

export async function FetchUrl<T>(
  url: string,
  options: RequestInit,
): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, options);

    if (!response.ok) {
      throw new Error(`Ошибка ${response.status}`);
    }

    return response.json();
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') {
      throw e;
    }

    if (e instanceof Error) {
      throw e;
    }

    throw new Error(String(e), { cause: e });
  }
}
