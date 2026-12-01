<script setup lang="ts">
import { markRaw } from "vue";
import { Sun, Moon } from "@primeicons/vue";
import { useTheme } from "@/composables/useTheme";

const { isDarkMode } = useTheme();
</script>

<template>
  <div class="theme-indicator">
    <component :is="isDarkMode ? markRaw(Moon) : markRaw(Sun)" :size="20" />
    <span class="theme-text">
      {{ isDarkMode ? "Modo Oscuro" : "Modo Claro" }}
    </span>
  </div>
</template>

<style scoped>
.theme-indicator {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: var(--bg-secondary);
  color: var(--text-primary);
  border-radius: 0.25rem;
  font-size: 0.875rem;
  transition: background-color 0.3s ease, color 0.3s ease;
  border: 1px solid var(--border-color);
}

.theme-text {
  user-select: none;
}

@media (max-width: 767px) {
  .theme-indicator {
    padding: 0.5rem;
    font-size: 0.75rem;
  }

  .theme-text {
    display: none;
  }
}
</style>

