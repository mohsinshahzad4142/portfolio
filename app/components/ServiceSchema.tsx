import JsonLd from "@/app/components/JsonLd";
import { absoluteUrl, createBreadcrumbJsonLd, createServiceJsonLd } from "@/lib/seoMetadata";

export default function ServiceSchema({
  name,
  serviceType,
  description,
  path,
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}) {
  return (
    <JsonLd
      data={[
        createBreadcrumbJsonLd([
          { name: "Home", url: absoluteUrl("/") },
          { name: "Services", url: absoluteUrl("/services") },
          { name, url: absoluteUrl(path) },
        ]),
        createServiceJsonLd({ name, serviceType, description, path }),
      ]}
    />
  );
}
