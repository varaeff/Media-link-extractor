import { ref } from "vue";
import { MEDIA_TYPES } from "@/types/media";

export function useMediaExtractor() {
  const media = ref({
    [MEDIA_TYPES.IMAGES]: [] as string[],
    [MEDIA_TYPES.VIDEOS]: [] as string[],
  });

  const isCopied = ref(false);

  const fetchMedia = async () => {
    try {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });

      if (tab?.id) {
        const response = await chrome.tabs.sendMessage(tab.id, {
          type: "GET_MEDIA",
        });

        if (response) media.value = response;
      }
    } catch (e) {
      console.error("Media Link Extractor Error: ", e);
    }
  };

  const copyToClipboard = async (links: string[]) => {
    if (!links.length) return;

    try {
      await navigator.clipboard.writeText(links.join("\n"));
      isCopied.value = true;
      setTimeout(() => {
        isCopied.value = false;
      }, 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return {
    media,
    isCopied,
    fetchMedia,
    copyToClipboard,
  };
}
