import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/content";

export const generateMetadata = () => pageMetadata("privacy", "/privacy");

export default function PrivacyPage() {
  return <LegalPage page="privacy" />;
}
