import Image from "next/image";
import type { PlaceRecord } from "../place-catalog";
import { placePhotoFor } from "../place-photos";
import { PhotoInformation } from "./photo-information";

export function VenueEditorialHeader({ place }: { place: PlaceRecord }) {
  const photo = placePhotoFor(place.slug);
  if (!photo) return null;
  return (
    <figure id="photo-credit" className="relative mt-7 scroll-mt-28">
      <div className="relative aspect-[16/9] overflow-hidden bg-paper-deep">
        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 100vw, 760px" className="object-cover" />
      </div>
      {photo.creditUrl && <PhotoInformation label={place.name} credit={photo.credit} creditUrl={photo.creditUrl} licenseUrl={photo.licenseUrl} licenseLabel="CC BY-SA 4.0" changes={photo.changes} />}
    </figure>
  );
}
