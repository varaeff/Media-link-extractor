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
      <TabsTrigger
        v-for="value in MEDIA_TYPES"
        :key="value"
        :value="value"
        class="text-[10px] uppercase font-bold tracking-tight cursor-pointer"
      >
        {{ value }}
      </TabsTrigger>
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
          <a
            :href="link"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[10px] font-mono truncate block text-foreground/70 hover:text-primary hover:underline selection:bg-primary/20"
            :title="link"
          >
            {{ link }}
          </a>
        </div>
      </ScrollArea>
    </TabsContent>
  </Tabs>
</template>
