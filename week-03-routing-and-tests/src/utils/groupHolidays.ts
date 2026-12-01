import type { BankHolidayEvent } from "../data/api"

export type HolidaysByYear = {
	year: string
	events: BankHolidayEvent[]
}

export function groupHolidaysByYear(events: BankHolidayEvent[]): HolidaysByYear[] {
	// Ensure dates are sorted chronologically before grouping
	const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date))

	const grouped = Object.groupBy(sorted, (event) => event.date.slice(0, 4))

	return Object.entries(grouped)
		.sort(([yearA], [yearB]) => yearA.localeCompare(yearB))
		.map(([year, yearEvents]) => ({
			year,
			events: yearEvents ?? [],
		}))
}
