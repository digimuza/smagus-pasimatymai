import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PrivacyContent } from "./PrivacyContent";

const BASE_URL = (
	process.env.NEXT_PUBLIC_URL || "http://localhost:7743"
).replace(/\/$/, "");

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "privacy" });
	const metaT = await getTranslations({ locale, namespace: "metadata" });
	const pageUrl =
		locale === "lt" ? `${BASE_URL}/privacy` : `${BASE_URL}/${locale}/privacy`;

	return {
		alternates: {
			canonical: pageUrl,
			languages: {
				en: `${BASE_URL}/en/privacy`,
				lt: `${BASE_URL}/privacy`,
			},
		},
		description: t("intro"),
		openGraph: {
			description: t("intro"),
			images: [{ height: 630, url: `${BASE_URL}/api/og`, width: 1200 }],
			title: `${t("title")} — ${metaT("title")}`,
			type: "website",
			url: pageUrl,
		},
		title: `${t("title")} — ${metaT("title")}`,
		twitter: {
			card: "summary_large_image",
			description: t("intro"),
			images: [`${BASE_URL}/api/og`],
			title: `${t("title")} — ${metaT("title")}`,
		},
	};
}

export default function PrivacyPage() {
	return <PrivacyContent />;
}
