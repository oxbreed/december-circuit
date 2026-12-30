import Image from "next/image";
import type { PlaceRecord } from "../place-catalog";
import { placePhotoFor } from "../place-photos";

export function VenueEditorialHeader({ place }: { place: PlaceRecord }) {
  const photo = placePhotoFor(place.slug);
  if (!photo) return null;
  return (
    <figure className="mt-7">
      <div className="relative aspect-[16/9] overflow-hidden bg-paper-deep">
        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 100vw, 760px" className="object-cover" />
      </div>
      {photo.creditUrl && <figcaption id="photo-credit" className="mt-1 scroll-mt-28 text-right text-xs leading-5 text-muted">
        Photo: <a href={photo.creditUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/30 underline-offset-2">{photo.credit}</a>{photo.licenseUrl && <> · <a className="underline decoration-ink/30 underline-offset-2" href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></>}{photo.changes && <> · {photo.changes}</>}
      </figcaption>}
    </figure>
  );
}
