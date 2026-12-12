import { bilingualPageMetadata, LocalizedGuide } from "../../components/bilingual-guide-page";

const slug = "lome-art-et-histoire";
export const metadata = bilingualPageMetadata(slug);

export default function Page() {
  return <LocalizedGuide slug={slug} />;
}
