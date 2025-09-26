<script setup lang="ts">
import { ref, watch } from 'vue';
import { GoogleMap, Polyline, CustomMarker } from 'vue3-google-map';

const props = defineProps<{
  isDrawing: boolean;
  onClearRoute: boolean;
  center: google.maps.LatLngLiteral;
}>();

const emit = defineEmits<{
  (e: 'routeUpdate', distance: number): void;
}>();

const config = useRuntimeConfig();
const apiKey = config.public.googleMapsApiKey as string;

const routePath = ref<google.maps.LatLngLiteral[]>([]);
const waypoints = ref<google.maps.LatLngLiteral[]>([]);
const polyKey = ref(0);

watch(() => props.onClearRoute, (shouldClear) => {
  if (shouldClear) {
    routePath.value = [];
    waypoints.value = [];
    emit('routeUpdate', 0);
  }
});

function handleMapClick(event: google.maps.MapMouseEvent) {
  if (!props.isDrawing || !event.latLng) return;

  waypoints.value.push(event.latLng.toJSON());

  if (waypoints.value.length < 2) {
    routePath.value = [...waypoints.value];
    polyKey.value++;
    return;
  }

  const origin = waypoints.value[0];
  const destination = waypoints.value[waypoints.value.length - 1];
  
  if (!origin || !destination) return;

  const directionsService = new google.maps.DirectionsService();
  const request: google.maps.DirectionsRequest = {
    origin: origin,
    destination: destination,
    waypoints: waypoints.value.slice(1, -1).map(w => ({ location: w, stopover: false })),
    travelMode: google.maps.TravelMode.WALKING
  };

  directionsService.route(request, (result, status) => {
    if (status === google.maps.DirectionsStatus.OK && result) {
      processDirectionsResult(result);
    } else {
      console.error(`Falha ao obter direções: ${status}`);
    }
  });
}

function processDirectionsResult(result: google.maps.DirectionsResult) {
  if (!result.routes || result.routes.length === 0) {
    console.error('A solicitação de direções não retornou rotas.');
    return;
  }

  const route = result.routes[0];
  if (!route || !route.overview_path || !route.legs) {
    console.error('A rota retornada não possui propriedades essenciais.');
    return;
  }

  routePath.value = route.overview_path.map(p => p.toJSON());
  polyKey.value++;

  let totalDistance = 0;
  for (const leg of route.legs) {
    if (leg && leg.distance && typeof leg.distance.value === 'number') {
      totalDistance += leg.distance.value;
    }
  }

  const distanceInKm = totalDistance / 1000;
  emit('routeUpdate', distanceInKm);
}

</script>

<template>
  <GoogleMap
    :api-key="apiKey"
    :center="props.center"
    :zoom="14"
    style="width: 100%; height: 100%"
    :disable-default-ui="true"
    :clickable-icons="false"
    @click="handleMapClick"
  >
    <Polyline
      :key="polyKey"
      :options="{
        path: routePath,
        strokeColor: '#22c55e',
        strokeOpacity: 1.0,
        strokeWeight: 5,
      }"
    />

    <CustomMarker v-if="waypoints.length > 0" :options="{ position: waypoints[0], anchorPoint: 'CENTER' }">
      <div class="w-4 h-4 rounded-full bg-white border-4 border-green-500 shadow-lg"></div>
    </CustomMarker>

    <CustomMarker v-if="waypoints.length > 1" :options="{ position: waypoints[waypoints.length - 1], anchorPoint: 'CENTER' }">
      <div class="w-4 h-4 rounded-full bg-red-500 border-4 border-white shadow-lg"></div>
    </CustomMarker>
  </GoogleMap>
</template>