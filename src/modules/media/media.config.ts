export type ImageFit = "cover" | "contain" | "fill" | "inside" | "outside";

export interface ImageVariant {
  width: number;
  height: number;
  fit: ImageFit;
}

export interface MediaVariantGroup {
  aspectRatio: string;
  variants: Record<string, ImageVariant>;
}

export interface MediaConfig {
  groups: Record<string, MediaVariantGroup>;
}


export const mediaConfig: MediaConfig = {
  groups: {
    thumbnail: {
      aspectRatio: "1:1",
      variants: {
        "1080p": { width: 1080, height: 1080, fit: "cover" },
        "720p": { width: 720, height: 720, fit: "cover" },
        "640p": { width: 640, height: 640, fit: "cover" },
        "360p": { width: 360, height: 360, fit: "cover" },
      },
    },

    medium: {
      aspectRatio: "3:2",
      variants: {
        "1080p": { width: 1620, height: 1080, fit: "inside" },
        "720p": { width: 1080, height: 720, fit: "inside" },
        "640p": { width: 960, height: 640, fit: "inside" },
        "360p": { width: 540, height: 360, fit: "inside" },
      },
    },

    large: {
      aspectRatio: "16:9",
      variants: {
        "1080p": { width: 1920, height: 1080, fit: "inside" },
        "720p": { width: 1280, height: 720, fit: "inside" },
        "640p": { width: 1138, height: 640, fit: "inside" },
        "360p": { width: 640, height: 360, fit: "inside" },
      },
    },
  },
};
