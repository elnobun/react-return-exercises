import { describe, expect, it } from "vitest";
import type { BankHolidayEvent } from "../data/api";
import { getDateState } from "../utils/dates";

const sampleHolidays: BankHolidayEvent[] = [
	{ title: "New Year’s Day", date: "2026-01-01", notes: "", bunting: true },
	{ title: "Christmas Day", date: "2026-12-25", notes: "", bunting: true },
	{ title: "Good Friday", date: "2027-03-26", notes: "", bunting: false },
]

describe("getDateState", () => {
	it('returns idle when no date has been submitted yet', () => {
		expect(getDateState(null, sampleHolidays)).toEqual({ status: 'idle' })
	})

	it('returns dateNotSelected when an empty string has been submitted', () => {
		expect(getDateState("", sampleHolidays)).toEqual({ status: 'dateNotSelected' })
	})

	it('returns yes with a matching holiday when the date is a bank holiday', () => {
		expect(getDateState('2026-12-25', sampleHolidays)).toEqual({
			status: 'yes',
			date: '2026-12-25',
			holiday: sampleHolidays[1]
		})
	})

	it("returns no along with the next upcoming holiday when the date is not a bank holiday", () => {
		expect(getDateState("2026-06-15", sampleHolidays)).toEqual({
			status: "no",
			date: "2026-06-15",
			nextHoliday: sampleHolidays[1],
		})
	})

	it('returns dateOutOfRange with bound before when the year is earlier than the dataset', () => {
		expect(getDateState('2025-12-25', sampleHolidays)).toEqual({
			status: 'dateOutOfRange',
			bound: 'before',
			year: 2026
		})
	})

	it('returns dateOutOfRange with bound after when the year is later than the dataset', () => {
		expect(getDateState('2028-01-01', sampleHolidays)).toEqual({
			status: 'dateOutOfRange',
			bound: 'after',
			year: 2027
		})
	})
})
