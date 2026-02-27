export const MEDIA_TYPES = {
  ALL: "all",
  IMAGES: "images",
  VIDEOS: "videos",
} as const;

export type MediaType = (typeof MEDIA_TYPES)[keyof typeof MEDIA_TYPES];

export interface MediaResponse {
  [MEDIA_TYPES.IMAGES]: string[];
  [MEDIA_TYPES.VIDEOS]: string[];
}
