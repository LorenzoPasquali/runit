import { ref, onMounted } from 'vue';

const isApiLoaded = ref(false);

export function useGoogleMapsApi() {
  onMounted(() => {
    if (isApiLoaded.value) {
      return;
    }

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
    script.defer = true;
    script.onload = () => {
      isApiLoaded.value = true;
    };
    script.onerror = () => {
      console.error("Google Maps API script could not be loaded.");
    };
    document.head.appendChild(script);
  });

  return {
    isApiLoaded
  };
}
