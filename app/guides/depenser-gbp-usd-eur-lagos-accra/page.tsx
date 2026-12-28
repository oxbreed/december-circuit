import { notFound } from "next/navigation";
import { africaSeoGuideBySlug } from "../../africa-seo-guides";
import { AfricaGuidePage, africaGuideMetadata } from "../../components/africa-guide-page";

const slug = "depenser-gbp-usd-eur-lagos-accra";
const guide = africaSeoGuideBySlug(slug);

export const metadata = guide ? africaGuideMetadata(guide) : { title: "Guide not found" };

export default function Page() {
  if (!guide) notFound();
  return <AfricaGuidePage guide={guide} />;
}
