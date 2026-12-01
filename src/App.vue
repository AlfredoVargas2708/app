<script setup lang="ts">
import { RouterView } from "vue-router";
import DynamicDialog from "primevue/dynamicdialog";
import Toast from "primevue/toast";
import { watch, type Ref } from "vue";
import { useElementStore } from "./stores/element.store";
import { storeToRefs } from "pinia";
import { useSetsStore } from "./stores/sets.store";
import { useDatabaseStore } from "./stores/database.store";
import { useToast } from "primevue/usetoast";
import { useMinifigStore } from "./stores/minifig.store";
import ConfirmPopup from "primevue/confirmpopup";
import { useTheme } from "./composables/useTheme";
import type { Axios, AxiosError } from "axios";

useTheme();

const { elementError, partCategoriesError, createElementError } =
  storeToRefs(useElementStore());
const {
  instructionsError,
  setColorsError,
  setMinifigsError,
  setPartQuantityError,
  setError,
  setPartsError,
  setMinifigs,
  setParts,
  createSetError,
} = storeToRefs(useSetsStore());
const {
  createError,
  inventarioError,
  createSuccess,
  editSucces,
  editError,
  deleteError,
  deleteSucces,
} = storeToRefs(useDatabaseStore());
const { minifigError, partsError, setsError } = storeToRefs(useMinifigStore());

const toast = useToast();

interface ErrorToast {
  error: Ref<AxiosError | unknown>;
  summary: string;
  onError?: () => void; // limpieza opcional del estado
}

const errorToasts: ErrorToast[] = [
  {
    error: elementError,
    summary: "Error Al Buscar Código",
  },
  {
    error: setError,
    summary: "Error Al Buscar Set",
  },
  {
    error: minifigError,
    summary: "Error Al Buscar Minifigura",
  },
  {
    error: partsError,
    summary: "Error Al Buscar Piezas De Minifigura",
  },
  {
    error: setMinifigsError,
    summary: "Error Al Buscar Sets Con Minifigura",
  },
  {
    error: setMinifigsError,
    summary: "Error Al Obtener Minifiguras",
    onError: () => (setMinifigs.value = null),
  },
  {
    error: setPartsError,
    summary: "Error Al Obtener Piezas",
    onError: () => (setParts.value = null),
  },
  {
    error: setColorsError,
    summary: "Error Al Obtener Colores Set",
  },
  {
    error: partCategoriesError,
    summary: "Error Al Obtener Categorías",
  },
  {
    error: createError,
    summary: "Error Al Crear Pedido",
  },
  {
    error: instructionsError,
    summary: "Error Al Obtener Instrucciones",
  },
  {
    error: setPartQuantityError,
    summary: "Error Al Buscar Cantidad Máxima Pieza En Set",
  },
  {
    error: inventarioError,
    summary: "Error Al Obtener Inventario",
  },
  {
    error: editError,
    summary: "Error Al Editar Inventario",
  },
  {
    error: createElementError,
    summary: "Error Al Crear Pieza",
  },
  {
    error: createSetError,
    summary: "Error Al Crear Set",
  },
  {
    error: deleteError,
    summary: "Error Al Eliminar Pedido",
  },
  {
    error: setsError,
    summary: "Error Obtener Sets Minifigura",
  },
];

errorToasts.forEach(({ error, summary, onError }) => {
  watch(error, (value) => {
    if (!value) return;
    onError?.();
    toast.add({
      severity: "error",
      summary,
      detail: (value as AxiosError<{ details?: { apiMessage?: string } }>)
        .response?.data?.details?.apiMessage ?? "",
      life: 4000,
    });
  });
});

watch(createSuccess, (success) => {
  if (success) {
    toast.add({
      severity: "success",
      summary: "Pedido Creado",
      detail: "Se agrego el pedido al inventario correctamente",
      life: 4000,
    });
  }
});

watch(editSucces, (success) => {
  if (success) {
    toast.add({
      severity: "success",
      summary: "Operación Editada",
      detail: "Se edito el pedido del inventario correctamente",
      life: 4000,
    });
  }
});

watch(deleteSucces, (success) => {
  if (success) {
    toast.add({
      severity: "success",
      summary: "Operación Eliminada",
      detail: "Se elimino el pedido del inventario correctamente",
      life: 4000,
    });
  }
});
</script>

<template>
  <div class="app-container">
    <RouterView />
  </div>
  <DynamicDialog />
  <ConfirmPopup />
  <Toast />
</template>

<style>
.app-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  min-height: 100vh;
  padding: 1rem;
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
}

.page-title {
  font-size: 2.25rem;
  margin: 0.67em 0;
  color: var(--text-primary);
  transition: color 0.3s ease;
}

@media (max-width: 991px) {
  .page-title {
    font-size: 1.875rem;
  }
}

@media (max-width: 767px) {
  .page-title {
    font-size: 1.5rem;
    margin: 0.5em 0;
  }
}
</style>
