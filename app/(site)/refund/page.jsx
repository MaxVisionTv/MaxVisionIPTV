import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/content";

export const generateMetadata = () => pageMetadata("refund", "/refund");

export default function RefundPage() {
  return <LegalPage page="refund" />;
}
