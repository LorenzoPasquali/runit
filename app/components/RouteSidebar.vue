<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Flash from 'vue-material-design-icons/Flash.vue'
import MapMarker from 'vue-material-design-icons/MapMarker.vue'
import Play from 'vue-material-design-icons/Play.vue'
import Stop from 'vue-material-design-icons/Stop.vue'
import TrashCan from 'vue-material-design-icons/TrashCan.vue'
import LightbulbOn from 'vue-material-design-icons/LightbulbOn.vue'
import Undo from 'vue-material-design-icons/Undo.vue'

const props = defineProps({
  startLocation: String,
  isDrawing: Boolean,
  waypointsCount: {
    type: Number,
    default: 0
  },
  routeDistance: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['update:startLocation', 'startDrawing', 'stopDrawing', 'clearRoute', 'center-updated', 'undo'])

const startLocationInput = ref<HTMLInputElement | null>(null);

onMounted(() => {
  const checkGoogle = () => {
    if (window.google && window.google.maps && window.google.maps.places) {
      if (startLocationInput.value) {
        const autocomplete = new google.maps.places.Autocomplete(startLocationInput.value);
        autocomplete.addListener('place_changed', () => {
          const place = autocomplete.getPlace();
          if (place.geometry && place.geometry.location) {
            emit('center-updated', place.geometry.location.toJSON(), 18);
            if (startLocationInput.value) {
              emit('update:startLocation', startLocationInput.value.value);
            }
          }
        });
      }
    } else {
      setTimeout(checkGoogle, 100);
    }
  };
  checkGoogle();
});

function updateStartLocation(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:startLocation', target.value)
}
</script>

<template>
  <div class="md:h-full flex flex-col">
    <div class="bg-sidebar/40 backdrop-blur-3xl rounded-3xl border border-border/10 shadow-2xl shadow-black/5 p-6 space-y-4 max-h-[50vh] overflow-y-auto md:max-h-none">
      <div class="mb-4 text-center">
        <div class="flex items-center justify-center gap-3">
          <div class="relative">
            <MapMarker :size="36" class="text-primary" />
          </div>
          <h1 class="text-2xl font-bold text-foreground tracking-wider">
            Run<span class="text-green-600">it</span>
          </h1>
        </div>
        <p class="text-sm text-muted-foreground mt-1">Planeje sua rota de corrida</p>
        <div class="h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-4"></div>
      </div>

      <div class="space-y-4">
        <div class="relative">
          <input
            ref="startLocationInput"
            id="startLocation"
            placeholder="Digite o endereço de partida..."
            :value="startLocation"
            @input="updateStartLocation"
            class="mt-1 bg-input/20 backdrop-blur-sm border-border/20 focus:border-primary/50 focus:ring-primary/20 w-full rounded-md p-2"
          />
        </div>
        
        <hr class="border-border/15" />
        
        <div class="space-y-3">
          <div class="flex gap-2">
            <button 
              v-if="!isDrawing"
              @click="emit('startDrawing')" 
              class="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 p-2 rounded-md flex items-center justify-center"
            >
              <Play />
              Iniciar Rota
            </button>
            <button 
              v-else
              @click="emit('stopDrawing')" 
              class="flex-1 bg-secondary/40 hover:bg-secondary/60 backdrop-blur-sm p-2 rounded-md flex items-center justify-center"
            >
              <Stop />
              Finalizar
            </button>
            <button
              v-if="props.waypointsCount > 0"
              @click="emit('undo')"
              class="border-border/20 hover:bg-accent/20 backdrop-blur-sm p-2 rounded-md"
            >
              <Undo />
            </button>
            <button 
              v-if="props.waypointsCount > 0"
              @click="emit('clearRoute')" 
              class="border-border/20 hover:bg-accent/20 backdrop-blur-sm p-2 rounded-md"
            >
              <TrashCan />
            </button>
          </div>
        </div>

        <div v-if="routeDistance > 0" class="space-y-2">
          <hr class="border-border/15" />
          <h3 class="text-foreground">Informações da Rota</h3>
          <div class="bg-muted/20 backdrop-blur-sm p-3 rounded-lg space-y-1 border border-border/15">
            <div class="flex justify-between text-foreground">
              <span>Distância:</span>
              <span class="text-primary font-medium">{{ routeDistance.toFixed(2) }} km</span>
            </div>
          </div>
        </div>
        
        <hr class="border-border/15" />
        
        <div class="text-sm text-muted-foreground bg-accent/15 backdrop-blur-sm p-3 rounded-lg border border-border/15 hidden md:block">
                <p class="flex items-center gap-2"><LightbulbOn /> <span class="text-primary">Dica:</span> Clique em pontos do mapa para traçar a rota.</p>
              </div>      </div>
    </div>
  </div>
</template>