<script setup lang="ts">
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MEDIA_TYPES, type MediaType } from "@/types/media";

defineProps<{ links: string[] }>();

const activeTab = defineModel<MediaType>("activeTab", {
  required: true,
  default: MEDIA_TYPES.ALL,
});
</script>

<template>
  <Tabs v-model="activeTab" class="w-full">
    <TabsList class="grid w-full grid-cols-3 mb-4 h-9">
      <TabsTrigger :value="MEDIA_TYPES.ALL" class="text-xs">{{
        MEDIA_TYPES.ALL
      }}</TabsTrigger>
      <TabsTrigger :value="MEDIA_TYPES.IMAGES" class="text-xs">{{
        MEDIA_TYPES.IMAGES
      }}</TabsTrigger>
      <TabsTrigger :value="MEDIA_TYPES.VIDEOS" class="text-xs">{{
        MEDIA_TYPES.VIDEOS
      }}</TabsTrigger>
    </TabsList>

    <TabsContent :value="activeTab" class="mt-0">
      <ScrollArea class="h-70 w-full rounded-md border bg-muted/10 p-2">
        <div
          v-if="!links.length"
          class="flex items-center justify-center h-65 text-muted-foreground text-xs italic"
        >
          No links found.
        </div>

        <div
          v-for="(link, index) in links"
          :key="link + index"
          class="py-1.5 px-2 mb-1 border-b border-transparent hover:border-border transition-all"
        >
          <p class="text-[10px] font-mono truncate flex-1 text-foreground/80">
            {{ link }}
          </p>
        </div>
      </ScrollArea>
    </TabsContent>
  </Tabs>
</template>
