import { createMediaRecord, listMedia } from "@/modules/media/repository/media.repository";

export function getMediaList() {
  return listMedia();
}

export function createMedia(input: { filename: string; mimeType: string }) {
  return createMediaRecord({
    ...input,
    bucket: "{{mediaBucketName}}",
  });
}
