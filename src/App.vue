<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useMediaExtractor } from "@/composables/useMediaExtractor";
import { Button } from "@/components/ui/button";
import { MediaTabs } from "@/widgets/mediaTabs";
import { MEDIA_TYPES, type MediaType } from "@/types/media";

const activeTab = ref<MediaType>(MEDIA_TYPES.ALL);
const { media, isCopied, fetchMedia, copyToClipboard } = useMediaExtractor();

const filteredLinks = computed(() => {
  if (activeTab.value === MEDIA_TYPES.IMAGES)
    return [...media.value[MEDIA_TYPES.IMAGES]];
  if (activeTab.value === MEDIA_TYPES.VIDEOS)
    return [...media.value[MEDIA_TYPES.VIDEOS]];
  return [
    ...media.value[MEDIA_TYPES.IMAGES],
    ...media.value[MEDIA_TYPES.VIDEOS],
  ];
});

onMounted(fetchMedia);
</script>

<template>
  <div class="w-105 p-4 bg-background antialiased">
    <div class="flex items-center justify-between mb-4 border-b pb-2">
      <h1 class="text-xl font-semibold tracking-tight text-primary">
        Media Linker
      </h1>
      <Button
        size="sm"
        class="cursor-pointer"
        :variant="isCopied ? 'outline' : 'default'"
        :disabled="!filteredLinks.length || isCopied"
        @click="copyToClipboard(filteredLinks)"
      >
        {{ isCopied ? "Copied" : `Copy ${activeTab}` }}
      </Button>
    </div>

    <MediaTabs v-model:active-tab="activeTab" :links="filteredLinks" />
  </div>
</template>
