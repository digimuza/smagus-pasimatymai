import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { trackPlausibleEvent } from "../plausible";

describe("trackPlausibleEvent()", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("does nothing when window is undefined (SSR)", () => {
		vi.stubGlobal("window", undefined);
		expect(() => trackPlausibleEvent("Session Start")).not.toThrow();
	});

	it("does nothing when window.plausible is not loaded", () => {
		vi.stubGlobal("window", {});
		expect(() => trackPlausibleEvent("Session Start")).not.toThrow();
	});

	it("calls window.plausible with the event name", () => {
		const mockPlausible = vi.fn();
		vi.stubGlobal("window", { plausible: mockPlausible });

		trackPlausibleEvent("Session Start");

		expect(mockPlausible).toHaveBeenCalledWith("Session Start", undefined);
	});

	it("passes props when provided", () => {
		const mockPlausible = vi.fn();
		vi.stubGlobal("window", { plausible: mockPlausible });

		trackPlausibleEvent("Session Complete", {
			audience: "romantic",
			locale: "en",
		});

		expect(mockPlausible).toHaveBeenCalledWith("Session Complete", {
			props: { audience: "romantic", locale: "en" },
		});
	});

	it("fires 'Premium Conversion' without props", () => {
		const mockPlausible = vi.fn();
		vi.stubGlobal("window", { plausible: mockPlausible });

		trackPlausibleEvent("Premium Conversion");

		expect(mockPlausible).toHaveBeenCalledOnce();
		expect(mockPlausible).toHaveBeenCalledWith("Premium Conversion", undefined);
	});

	it("fires 'Share Event' with type prop", () => {
		const mockPlausible = vi.fn();
		vi.stubGlobal("window", { plausible: mockPlausible });

		trackPlausibleEvent("Share Event", { type: "question" });

		expect(mockPlausible).toHaveBeenCalledWith("Share Event", {
			props: { type: "question" },
		});
	});

	describe("event name types", () => {
		beforeEach(() => {
			vi.stubGlobal("window", { plausible: vi.fn() });
		});

		it.each([
			"Session Start",
			"Session Complete",
			"Premium Conversion",
			"Share Event",
		] as const)("accepts %s as a valid event name", (name) => {
			expect(() => trackPlausibleEvent(name)).not.toThrow();
		});
	});
});
