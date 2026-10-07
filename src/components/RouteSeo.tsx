import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { getPageSeo, SITE_URL } from "@/lib/seo";

export default function RouteSeo() {
  const { pathname } = useLocation();
  const page = getPageSeo(pathname);
  const breadcrumbs = page.indexable && page.path !== "/" ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "The English Club Alexandria", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: page.title.split(" | ")[0], item: page.canonical },
    ],
  } : null;

  return (
    <Helmet>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="robots" content={page.indexable ? "index, follow, max-image-preview:large" : "noindex, follow"} />
      <link rel="canonical" href={page.canonical} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={page.canonical} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      {breadcrumbs && <script type="application/ld+json">{JSON.stringify(breadcrumbs)}</script>}
    </Helmet>
  );
}