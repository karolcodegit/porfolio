import type { Metadata } from "next";
import { EmailSignatureStudio } from "@/components/EmailSignatureStudio";

export const metadata: Metadata = {
  title: "Email signature — Karol Znojkiewicz",
  description: "A professional email signature using the site portrait, tuned for light and dark inboxes.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "/en/signature",
    languages: {
      pl: "/stopka",
      en: "/en/signature",
    },
  },
};

export default function SignaturePage() {
  return <EmailSignatureStudio locale="en" />;
}
