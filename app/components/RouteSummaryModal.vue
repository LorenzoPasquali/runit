<script setup lang="ts">
import { ref, watch } from 'vue';
import { GoogleMap, Polyline } from 'vue3-google-map';

const props = defineProps<{
  show: boolean;
  routePath: google.maps.LatLngLiteral[];
  routeDistance: number;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const config = useRuntimeConfig();
const apiKey = config.public.googleMapsApiKey as string;

const mapRef = ref<typeof GoogleMap | null>(null);

const mapOptions = {
  mapTypeId: 'satellite',
  disableDefaultUI: true,
  clickableIcons: false,
  gestureHandling: 'greedy'
};

watch(() => props.show, (isShowing) => {
  if (isShowing) {
    setTimeout(centerMapToRoute, 100);
  }
});

watch(() => mapRef.value?.map, (map) => {
  if (map) {
    map.setOptions(mapOptions);
    centerMapToRoute();
  }
});

function centerMapToRoute() {
  if (!mapRef.value?.map || props.routePath.length === 0) return;

  const bounds = new google.maps.LatLngBounds();
  props.routePath.forEach(point => bounds.extend(point));
  mapRef.value.map.fitBounds(bounds, 100);
}

</script>

<template>
  <div v-if="show" class="absolute inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4 sm:p-8">
    <div class="bg-gray-900/80 border border-green-500/20 rounded-2xl shadow-2xl shadow-green-500/10 w-full h-full flex flex-col relative overflow-hidden">
      <div class="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/80 to-transparent">
        <h2 class="text-xl sm:text-2xl font-bold text-white">Resumo do Percurso</h2>
        <button @click="emit('close')" class="text-white bg-black/50 rounded-full w-8 h-8 flex items-center justify-center text-2xl hover:bg-red-500/50 transition-colors">&times;</button>
      </div>

      <div class="flex-grow w-full h-full rounded-2xl overflow-hidden">
        <GoogleMap
          ref="mapRef"
          :api-key="apiKey"
          :options="mapOptions"
          style="width: 100%; height: 100%"
        >
          <Polyline :options="{ path: routePath, strokeColor: '#22c55e', strokeWeight: 6 }" />
        </GoogleMap>
      </div>

      <div class="absolute bottom-0 left-0 right-0 p-4 flex justify-center items-center z-10 bg-gradient-to-t from-black/80 to-transparent">
        <div class="text-center">
          <p class="text-white text-lg">Distância Total</p>
          <p class="text-green-400 font-bold text-4xl">{{ routeDistance.toFixed(2) }} <span class="text-2xl">km</span></p>
        </div>
      </div>
    </div>
  </div>
</template>
