import { partnerEarning } from "../affiliate-config";
import { HomeTravelPartnersView } from "./home-travel-partners-view";

/** Front-page credibility strip for the four verified affiliate partners. */
export function HomeTravelPartners() {
  return (
    <HomeTravelPartnersView
      earning={{
        expedia: partnerEarning("expedia"),
        booking: partnerEarning("booking"),
        wise: partnerEarning("wise"),
        saily: partnerEarning("saily"),
      }}
    />
  );
}
