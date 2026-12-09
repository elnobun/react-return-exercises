import { describe, expect, test } from "vitest"
import type { BankHolidayEvent } from "../data/api"
import { groupHolidaysByYear } from "../utils/groupHolidays"

describe("groupHolidaysByYear", () => {
	test("groups holidays by year with the right counts per year", () => {
		const events: BankHolidayEvent[] = [
			{ title: "Christmas Day", date: "2026-12-25", notes: "", bunting: true },
			{ title: "Boxing Day", date: "2026-12-28", notes: "Substitute day", bunting: true },
			{ title: "New Year’s Day", date: "2027-01-01", notes: "", bunting: true },
		]

		const result = groupHolidaysByYear(events)

		expect(result).toHaveLength(2)
		expect(result[0].year).toBe("2026")
		expect(result[0].events).toHaveLength(2)
		expect(result[1].year).toBe("2027")
		expect(result[1].events).toHaveLength(1)
	})

	test("keeps years in chronological order and dates in chronological order within each year", () => {
		const unsortedEvents: BankHolidayEvent[] = [
			{ title: "Good Friday", date: "2027-03-26", notes: "", bunting: false },
			{ title: "Boxing Day", date: "2026-12-28", notes: "Substitute day", bunting: true },
			{ title: "New Year’s Day", date: "2027-01-01", notes: "", bunting: true },
			{ title: "Christmas Day", date: "2026-12-25", notes: "", bunting: true },
		]

		const result = groupHolidaysByYear(unsortedEvents)

		expect(result.map((group) => group.year)).toEqual(["2026", "2027"])
		expect(result[0].events.map((event) => event.date)).toEqual(["2026-12-25", "2026-12-28"])
		expect(result[1].events.map((event) => event.date)).toEqual(["2027-01-01", "2027-03-26"])
	})

	test("returns an empty array when given an empty list", () => {
		expect(groupHolidaysByYear([])).toEqual([])
	})
})
