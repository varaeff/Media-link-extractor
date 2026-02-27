/// <reference types="chrome" />

import { type MediaResponse, MEDIA_TYPES } from "../types/media";

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "GET_MEDIA") {
    const currentOrigin = window.location.origin;

    const getBaseUrl = (url: string | null | undefined): string => {
      if (!url) return "";

      const [withoutQuery] = url.split("?");
      const [withoutHash] = (withoutQuery || "").split("#");
      return withoutHash || "";
    };

    const imageElements = Array.from(document.querySelectorAll("img"));
    const cleanImages = imageElements
      .map((img) => {
        const src = img.src || img.getAttribute("data-src");
        return getBaseUrl(src);
      })
      .filter((src): src is string => {
        return (
          Boolean(src) &&
          src.startsWith("http") &&
          src !== currentOrigin + "/" &&
          !src.includes("pixel") &&
          !src.startsWith("data:")
        );
      });

    const videoElements = Array.from(document.querySelectorAll("video"));
    const videoLinks = Array.from(document.querySelectorAll('a[href*=".mp4"]'));

    const cleanVideos = [
      ...videoElements.map((v) => v.currentSrc || v.src),
      ...videoLinks.map((a) => (a as HTMLAnchorElement).href),
    ]
      .map(getBaseUrl)
      .filter((src): src is string => {
        return (
          Boolean(src) && src.startsWith("http") && !src.startsWith("blob:")
        );
      });

    const data: MediaResponse = {
      [MEDIA_TYPES.IMAGES]: [...new Set(cleanImages)],
      [MEDIA_TYPES.VIDEOS]: [...new Set(cleanVideos)],
    };

    sendResponse(data);
  }
  return true;
});
