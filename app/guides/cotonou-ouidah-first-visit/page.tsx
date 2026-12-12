import { bilingualPageMetadata, LocalizedGuide } from "../../components/bilingual-guide-page";

const slug = "cotonou-ouidah-first-visit";
export const metadata = bilingualPageMetadata(slug);

export default function Page() {
  return <LocalizedGuide slug={slug} />;
}
