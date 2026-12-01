import { ref, onMounted, onUnmounted } from 'vue';

type ThemeMode = 'light' | 'dark';

const isDarkMode = ref<boolean>(false);

export function useTheme() {
  const initTheme = () => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark);
  };

  const setTheme = (dark: boolean) => {
    isDarkMode.value = dark;
    document.documentElement.classList.toggle('app-dark', dark);
    // PrimeVue usa .p-dark
    document.documentElement.classList.toggle('p-dark', dark);
  };

  const getTheme = (): ThemeMode => {
    return isDarkMode.value ? 'dark' : 'light';
  };

  let mediaQuery: MediaQueryList | undefined;
  const handleChange = (e: MediaQueryListEvent) => {
    setTheme(e.matches);
  };

  onMounted(() => {
    // Inicializa con la preferencia del navegador
    initTheme();

    // Escucha cambios en la preferencia del sistema
    mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    // Soporta tanto la API antigua como la nueva
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }

  });

  onUnmounted(() => {
    if (!mediaQuery) return;
    if (mediaQuery.removeEventListener) {
      mediaQuery.removeEventListener('change', handleChange);
    } else {
      mediaQuery.removeListener(handleChange);
    }
  });

  return {
    isDarkMode,
    setTheme,
    getTheme,
    initTheme,
  };
}
