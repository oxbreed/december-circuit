import { landmarks } from "../landmarks";
import { PhotoInformation } from "./photo-information";

/** Match existing exact image assets, never infer an author's name from a city or subject. */
export function LandmarkPhotoInformation({ src, label, caption }: { src: string; label: string; caption?: string }) {
  const photo = landmarks.find((item) => item.src === src);
  const credit = photo?.credit;
  const licenseLabel = credit?.includes("CC BY-SA 4.0") ? "CC BY-SA 4.0" : credit?.includes("CC BY 4.0") ? "CC BY 4.0" : undefined;
  const licenseUrl = licenseLabel === "CC BY-SA 4.0" ? "https://creativecommons.org/licenses/by-sa/4.0/" : licenseLabel === "CC BY 4.0" ? "https://creativecommons.org/licenses/by/4.0/" : undefined;
  const creator = credit?.match(/^Photo: (.*?), CC BY(?:-SA)? 4\.0, Wikimedia Commons/)?.[1];
  return <PhotoInformation label={label} credit={creator || credit} creditUrl={photo?.creditUrl} licenseUrl={licenseUrl} licenseLabel={licenseLabel}
    changes={licenseLabel ? "Cropped for display" : undefined} caption={caption} />;
}
