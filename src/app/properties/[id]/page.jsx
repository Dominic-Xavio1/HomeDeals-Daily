import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { formatUsdPrice, getPropertyTypeLabel } from "@/lib/format";
import { getAvailableDealById } from "@/lib/public-deals";
import { SITE_URL } from "@/lib/site-config";

function getDescription(deal) {
  const description =
    deal.description ||
    `${deal.title} in ${deal.location}, listed by Home Deals Daily. Contact our Kigali property team to arrange a viewing.`;
  return description.length > 160
    ? `${description.slice(0, 157).trimEnd()}...`
    : description;
}

async function loadDeal(params) {
  const { id } = await params;
  return getAvailableDealById(id);
}

export async function generateMetadata({ params }) {
  const deal = await loadDeal(params);
  if (!deal) notFound();

  const canonical = `/properties/${deal.id}`;
  const title = `${deal.title} in ${deal.location}`;
  const description = getDescription(deal);
  const images = deal.image_urls.length ? deal.image_urls : ["/logo1.png"];

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: `${SITE_URL}${canonical}`,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

export default async function PropertyPage({ params }) {
  await connection();
  const deal = await loadDeal(params);
  if (!deal) notFound();

  const images = deal.image_urls.length ? deal.image_urls : ["/logo1.png"];
  const whatsappText = `Hi! I'm interested in "${deal.title}" (${deal.location}) listed at ${formatUsdPrice(deal.price)}${deal.price_period || ""}. Is it still available?`;

  return (
    <main className="min-h-screen bg-[#101827] text-[#F5F5F0] px-6 py-10 lg:px-10">
      <article className="max-w-5xl mx-auto">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/55">
          <Link href="/" className="hover:text-[#F5A623]">
            Home
          </Link>
          <span aria-hidden="true"> / </span>
          <Link href="/#properties" className="hover:text-[#F5A623]">
            Properties
          </Link>
          <span aria-hidden="true"> / </span>
          <span className="text-white">{deal.title}</span>
        </nav>

        <header className="mb-8">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#F5A623]">
            {getPropertyTypeLabel(deal.property_type)} in {deal.location}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold">{deal.title}</h1>
          <p className="mt-4 text-2xl font-semibold text-[#F5A623]">
            {formatUsdPrice(deal.price)}
            {deal.price_period}
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2">
          {images.map((image, index) => (
            <img
              key={`${image}-${index}`}
              src={image}
              alt={`${deal.title} property photo ${index + 1}`}
              className="w-full aspect-[4/3] rounded-xl object-cover bg-[#1A2535]"
            />
          ))}
        </div>

        <section aria-labelledby="property-details-heading" className="py-8">
          <h2 id="property-details-heading" className="text-xl font-semibold">
            Property details
          </h2>
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
            {deal.beds !== null && (
              <div>
                <dt className="text-white/50">Bedrooms</dt>
                <dd className="mt-1">{deal.beds}</dd>
              </div>
            )}
            {deal.baths !== null && (
              <div>
                <dt className="text-white/50">Bathrooms</dt>
                <dd className="mt-1">{deal.baths}</dd>
              </div>
            )}
            {deal.area_sqm !== null && (
              <div>
                <dt className="text-white/50">Area</dt>
                <dd className="mt-1">{deal.area_sqm} m²</dd>
              </div>
            )}
            <div>
              <dt className="text-white/50">Location</dt>
              <dd className="mt-1">{deal.location}</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="property-description-heading">
          <h2
            id="property-description-heading"
            className="text-xl font-semibold"
          >
            About this property
          </h2>
          <p className="mt-4 max-w-3xl whitespace-pre-line leading-relaxed text-white/70">
            {deal.description ||
              `Contact Home Deals Daily for more details about ${deal.title}.`}
          </p>
        </section>

        <a
          href={`https://wa.me/250780367259?text=${encodeURIComponent(whatsappText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-lg bg-[#F5A623] px-6 py-3 font-semibold text-[#101827] hover:bg-[#E09612]"
        >
          Enquire about this property
        </a>
      </article>
    </main>
  );
}
