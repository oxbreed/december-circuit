import { bilingualPageMetadata, LocalizedGuide } from "../../components/bilingual-guide-page";

const slug = "niger-patrimoine-et-conseils";
export const metadata = bilingualPageMetadata(slug);

export default function Page() {
  return <LocalizedGuide slug={slug} />;
}
