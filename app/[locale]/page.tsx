import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { CookieConsent } from "@/components/CookieConsent";
import { BackgroundGlow } from "@/components/landing/BackgroundGlow";
import { BottomCTA } from "@/components/landing/BottomCTA";
import { FAQ } from "@/components/landing/FAQ";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingNav } from "@/components/landing/LandingNav";
import { ModeShowcase } from "@/components/landing/ModeShowcase";
import { locales } from "@/i18n/config";

const BASE_URL = (
	process.env.NEXT_PUBLIC_URL || "http://localhost:7743"
).replace(/\/$/, "");

export async function generateStaticParams() {
	return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "metadata" });
	const pageUrl = locale === "lt" ? BASE_URL : `${BASE_URL}/${locale}`;
	const ogImageUrl = `${BASE_URL}/api/og`;

	return {
		alternates: {
			canonical: pageUrl,
			languages: {
				en: `${BASE_URL}/en`,
				lt: BASE_URL,
			},
		},
		description: t("description"),
		openGraph: {
			description: t("description"),
			images: [{ height: 630, url: ogImageUrl, width: 1200 }],
			locale: locale === "lt" ? "lt_LT" : "en_US",
			title: t("title"),
			type: "website",
			url: pageUrl,
		},
		title: t("title"),
		twitter: {
			card: "summary_large_image",
			description: t("description"),
			images: [ogImageUrl],
			title: t("title"),
		},
	};
}

async function JsonLd({ locale }: { locale: string }) {
	const metaT = await getTranslations({ locale, namespace: "metadata" });
	const landingT = await getTranslations({ locale, namespace: "landing" });
	const pageUrl = locale === "lt" ? BASE_URL : `${BASE_URL}/${locale}`;
	const faqItems = landingT.raw("faq.items") as Array<{
		answer: string;
		question: string;
	}>;

	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebSite",
				description: metaT("description"),
				inLanguage: locale === "lt" ? "lt" : "en",
				name: metaT("title"),
				url: pageUrl,
			},
			{
				"@type": "WebApplication",
				applicationCategory: "GameApplication",
				description: metaT("description"),
				inLanguage: locale === "lt" ? "lt" : "en",
				name: metaT("title"),
				offers: {
					"@type": "Offer",
					price: "0",
					priceCurrency: "EUR",
				},
				operatingSystem: "Any",
				url: pageUrl,
			},
			{
				"@type": "FAQPage",
				mainEntity: faqItems.map((item) => ({
					"@type": "Question",
					acceptedAnswer: {
						"@type": "Answer",
						text: item.answer,
					},
					name: item.question,
				})),
			},
		],
	};

	return (
		<script
			dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			type="application/ld+json"
		/>
	);
}

export default async function LandingPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;

	return (
		<div className="relative flex min-h-screen flex-col overflow-hidden">
			<JsonLd locale={locale} />
			<BackgroundGlow />
			<LandingNav />

			<main className="relative z-10 flex-1">
				<HeroSection />
				<ModeShowcase />
				<HowItWorks />
				<FAQ />
				<BottomCTA />
			</main>

			<LandingFooter />
			<CookieConsent />
		</div>
	);
}
