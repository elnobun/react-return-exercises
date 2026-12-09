import { describe, expect, it } from "vitest";
import { formatRelativeDays } from "../utils/formatData";

describe("formatRelativeDays", () => {
	it("returns today when the holiday matches todayISO", () => {
		expect(formatRelativeDays('2026-12-25', '2026-12-25')).toBe("today")
	})

	it("returns tomorrow when the holiday is one day after todayISO", () => {
		expect(formatRelativeDays('2026-12-25', '2026-12-24')).toBe('tomorrow')
	})

	it("returns in N days when the holiday is several days ahead of todayISO", () => {
		expect(formatRelativeDays('2026-12-25', '2026-12-20')).toBe('in 5 days')
	})
})
