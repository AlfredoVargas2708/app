import { defineStore } from "pinia";
import { ref } from "vue";
import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

const REFRESH_INTERVAL_MS = 14 * 60 * 1000; // 14 min (margen antes de los 15 min)
const AUTH_URL = import.meta.env.VITE_API_URL;

// Instancia de Axios dedicada para evitar bucles infinitos en el interceptor
const authClient = axios.create({
  withCredentials: true, // Útil si el refresh token viaja en cookie HttpOnly
});

export const useLoginStore = defineStore("login", () => {
  const accessToken = ref<string | null>(null);
  const refreshPromise = ref<Promise<string> | null>(null);
  const intervalId = ref<ReturnType<typeof setInterval> | null>(null);

  function setToken(token: string | null) {
    accessToken.value = token;
  }

  function clearSession() {
    accessToken.value = null;
    stopAutoRefresh();
  }

  async function solicitarNuevoToken(): Promise<string> {
    // Si ya hay una renovación en curso, todas las llamadas esperan la misma promesa
    if (refreshPromise.value) {
      return refreshPromise.value;
    }

    refreshPromise.value = (async () => {
      try {
        const { data } = await authClient.post<{ token?: string }>(
          `${AUTH_URL}/login/auth`,
          {},
          {
            headers: accessToken.value
              ? { Authorization: `Bearer ${accessToken.value}` }
              : undefined,
          },
        );

        if (!data?.token) {
          throw new Error("La respuesta no incluyó un token válido");
        }

        console.log(data.token);
        accessToken.value = data.token;
        return data.token;
      } catch (error) {
        clearSession();
        throw error;
      } finally {
        refreshPromise.value = null;
      }
    })();

    return refreshPromise.value;
  }

  function startAutoRefresh() {
    stopAutoRefresh();

    intervalId.value = setInterval(async () => {
      try {
        await solicitarNuevoToken();
      } catch (error) {
        console.error("Error al renovar el token periódicamente:", error);
      }
    }, REFRESH_INTERVAL_MS);
  }

  function stopAutoRefresh() {
    if (intervalId.value !== null) {
      clearInterval(intervalId.value);
      intervalId.value = null;
    }
  }

  async function ensureToken(): Promise<string> {
    if (accessToken.value) {
      return accessToken.value;
    }
    return await solicitarNuevoToken();
  }

  return {
    accessToken,
    refreshPromise,
    intervalId,
    setToken,
    clearSession,
    solicitarNuevoToken,
    startAutoRefresh,
    stopAutoRefresh,
    ensureToken
  };
});
