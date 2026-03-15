export type MediaRecord = {
  id: string;
  filename: string;
  mimeType: string;
  bucket: string;
};

const mediaStore: MediaRecord[] = [];

export function listMedia() {
  return mediaStore;
}

export function createMediaRecord(input: Omit<MediaRecord, "id">) {
  const record: MediaRecord = {
    id: crypto.randomUUID(),
    ...input,
  };

  mediaStore.push(record);
  return record;
}
