<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

import RouteSidebar from '~/components/RouteSidebar.vue'
import MapCanvas from '~/components/MapCanvas.vue'
import RouteSummaryModal from '~/components/RouteSummaryModal.vue'

const startLocation = ref('')
const isDrawing = ref(false)
const center = ref({ lat: -29.1678, lng: -51.1794 })
const zoom = ref(14)
const waypoints = ref<google.maps.LatLngLiteral[]>([])
const routeDistance = ref(0)
const routePath = ref<google.maps.LatLngLiteral[]>([])
const showSummaryModal = ref(false)
const clearRouteTrigger = ref(false);
const isApiLoaded = ref(false)

const pinCursorStyle = `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="%2322c55e" viewBox="0 0 16 16"><path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg>') 12 24, auto`;

watch(isDrawing, (isCurrentlyDrawing) => {
  if (isCurrentlyDrawing) {
    document.body.style.cursor = pinCursorStyle;
  } else {
    document.body.style.cursor = 'default';
  }
});

onMounted(() => {
  const config = useRuntimeConfig();
  const apiKey = config.public.googleMapsApiKey as string;
  const scriptId = 'google-maps-script';

  if (document.getElementById(scriptId)) {
    isApiLoaded.value = true;
    return;
  }

  const script = document.createElement('script');
  script.id = scriptId;
  script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places,geometry`;
  script.async = true;
  script.onload = () => {
    isApiLoaded.value = true;
  };
  document.head.appendChild(script);
});

function handleStartDrawing() {
  isDrawing.value = true;
}

function handleStopDrawing() {
  if (waypoints.value.length > 1) {
    showSummaryModal.value = true;
  }
  isDrawing.value = false;
}

function handleClearRoute() {
  waypoints.value = [];
  routeDistance.value = 0;
  routePath.value = [];
  clearRouteTrigger.value = true; // Trigger MapCanvas to clear its internal state
  isDrawing.value = false;
}

function handleCenterUpdated(newCenter: google.maps.LatLngLiteral, newZoom?: number) {
  center.value = newCenter;
  zoom.value = newZoom || 14;
}

function handleAddWaypoint(latLng: google.maps.LatLngLiteral) {
  waypoints.value.push(latLng);
}

function handleUndo() {
  waypoints.value.pop();
  if (waypoints.value.length === 0) {
    isDrawing.value = false;
  }
}

function handleRouteUpdate(distance: number) {
  routeDistance.value = distance;
}

function handleRoutePathUpdate(path: google.maps.LatLngLiteral[]) {
  routePath.value = path;
}

function handleCloseModal() {
  showSummaryModal.value = false;
  handleClearRoute();
}

</script>

<template>
  <div class="w-full h-screen relative overflow-hidden">
    <div v-if="isApiLoaded">
      <div class="absolute inset-0">
        <MapCanvas
          :is-drawing="isDrawing"
          @route-update="handleRouteUpdate"
          :on-clear-route="clearRouteTrigger"
          @route-path-update="handleRoutePathUpdate"
          :center="center"
          :zoom="zoom"
        />
      </div>
      
      <div class="absolute p-4 bottom-0 left-0 right-0 md:p-0 md:top-6 md:left-6 md:bottom-auto md:w-96 md:right-auto">
        <RouteSidebar
          v-model:startLocation="startLocation"
          :is-drawing="isDrawing"
          :waypoints-count="waypoints.length"
          :route-distance="routeDistance"
          @start-drawing="handleStartDrawing"
          @stop-drawing="handleStopDrawing"
          @clear-route="handleClearRoute"
          @center-updated="handleCenterUpdated"
          @undo="handleUndo"
        />
      </div>

      <RouteSummaryModal
        :show="showSummaryModal"
        :route-path="routePath"
        :route-distance="routeDistance"
        @close="handleCloseModal"
      />
    </div>
    <div v-else class="w-full h-full flex items-center justify-center bg-gray-800 text-white">
      <p>Carregando mapa...</p>
    </div>
  </div>
</template>

<style>
@tailwind base;
@tailwind components;
@tailwind utilities;

body, html, #__nuxt {
  @apply h-full w-full m-0 p-0;
}
</style>