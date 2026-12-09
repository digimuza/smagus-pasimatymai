"use client";

import { useEffect } from "react";
import { analytics } from "@/lib/analytics";
import { trackPlausibleEvent } from "@/lib/plausible";

export function useSessionTracking(meta: {
	audience?: string;
	locale?: string;
}) {
	useEffect(() => {
		analytics.init({
			audience: meta.audience,
			locale: meta.locale,
		});

		trackPlausibleEvent("Session Start", {
			audience: meta.audience ?? "unknown",
			locale: meta.locale ?? "unknown",
		});

		return () => {
			analytics.destroy();
		};
	}, [meta.audience, meta.locale]);
}
