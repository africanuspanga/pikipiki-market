import RootDocument, { baseMetadata, baseViewport } from "@/components/root-document";
export const metadata = { ...baseMetadata, robots: { index: false, follow: false } };
export const viewport = baseViewport;
export default function AdminLayout({ children }: { children: React.ReactNode }) { return <RootDocument>{children}</RootDocument>; }
