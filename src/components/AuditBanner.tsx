import Link from "next/link";

export default function AuditBanner() {
  return (
    <div className="audit-banner">
      <Link href="/audit" className="audit-banner-link">
        Get your product/website audited for free →
      </Link>
    </div>
  );
}
