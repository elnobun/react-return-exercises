import { useState } from "react";
import { divisionLabels, type BankHolidayEvent } from "../data/api";
import { getDateState } from "../utils/dates";
import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react"
import CheckHolidayDate from "../components/CheckHolidayDate";
import userEvent from "@testing-library/user-event"

const sampleHolidays: BankHolidayEvent[] = [
	{ title: "Christmas Day", date: "2026-12-25", notes: "", bunting: true },
]

function CheckHolidayDateTestWrapper() {
	const [submittedDate, setSubmittedDate] = useState<string | null>(null);
	const dateState = getDateState(submittedDate, sampleHolidays);

	function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault()
		const rawDate = String(new FormData(e.currentTarget).get('date') ?? '')
		setSubmittedDate(rawDate)
	}

	return (
		<CheckHolidayDate
			dateState={dateState}
			region="england-and-wales"
			divisionLabels={divisionLabels}
			onSubmit={handleSubmit}
			onDateClear={() => setSubmittedDate(null)}
		/>
	);
}

describe("CheckHolidayDate", () => {
	test("shows 'Enter a date' message when no date is submitted", async () => {
		const user = userEvent.setup();
		render(<CheckHolidayDateTestWrapper />);
		await user.click(screen.getByRole("button", { name: /check date/i }));
		expect(screen.getByText("Enter a date")).toBeInTheDocument();
		expect(screen.getByLabelText("Date")).toBeInvalid();
	})
});
