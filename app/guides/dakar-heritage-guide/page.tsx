import { bilingualPageMetadata, LocalizedGuide } from "../../components/bilingual-guide-page";

const slug = "dakar-heritage-guide";
export const metadata = bilingualPageMetadata(slug);

export default function Page() {
  return <LocalizedGuide slug={slug} />;
}
