import type {Media} from './types';

/** Visible pixel size after a Sanity crop, used to reserve space before the file loads. */
export function framedSize(media?: Media | null): {width: number; height: number} | undefined {
  if (media?.kind === 'image' && media.image?.dimensions?.width && media.image.dimensions.height) {
    const crop = media.image.crop;
    const width = media.image.dimensions.width * (1 - (crop?.left ?? 0) - (crop?.right ?? 0));
    const height = media.image.dimensions.height * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0));
    if (width > 0 && height > 0) return {width, height};
  }
  const video = media?.kind === 'video' ? media.video?.asset?.dimensions : null;
  if (video?.width && video?.height) return {width: video.width, height: video.height};
}
