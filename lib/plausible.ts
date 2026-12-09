type PlausibleProps = Record<string, string | number | boolean>;

export type PlausibleEventName =
	| "Session Start"
	| "Session Complete"
	| "Premium Conversion"
	| "Share Event";

declare global {
	interface Window {
		plausible?: (
			eventName: string,
			options?: { props?: PlausibleProps },
		) => void;
	}
}

export function trackPlausibleEvent(
	name: PlausibleEventName,
	props?: PlausibleProps,
): void {
	if (typeof window === "undefined" || !window.plausible) return;
	window.plausible(name, props ? { props } : undefined);
}
