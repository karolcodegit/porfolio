import type { Metadata } from "next";
import { EmailSignatureStudio } from "@/components/EmailSignatureStudio";

export const metadata: Metadata = {
  title: "Stopka e-mail — Karol Znojkiewicz",
  description: "Profesjonalna stopka e-mail z portretem ze strony, gotowa na jasny i ciemny motyw.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "/stopka",
    languages: {
      pl: "/stopka",
      en: "/en/signature",
    },
  },
};

export default function SignaturePage() {
  return <EmailSignatureStudio locale="pl" />;
}
