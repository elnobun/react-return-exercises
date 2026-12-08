import { render, screen, within } from "@testing-library/react";
import type { BankHolidaysResponse, RegionOutletContext } from "../data/api";
import { MemoryRouter, Outlet, Route, Routes } from "react-router";
import RegionAllPage from "../components/pages/RegionAllPage";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

const sampleData: BankHolidaysResponse = {
	"england-and-wales": {
		division: "england-and-wales",
		events: [
			{ title: "Christmas Day", date: "2026-12-25", notes: "", bunting: true },
			{ title: "Boxing Day", date: "2026-12-28", notes: "Substitute day", bunting: true },
			{ title: "New Year’s Day", date: "2027-01-01", notes: "", bunting: true },
		],
	},
	scotland: { division: "scotland", events: [] },
	"northern-ireland": { division: "northern-ireland", events: [] },
}

function renderRegionAllPage(context: RegionOutletContext) {
	return render(
		<MemoryRouter initialEntries={[`/${context.region}/all`]}>
			<Routes>
				<Route element={<Outlet context={context} />}>
					<Route path="/:region/all" element={<RegionAllPage />} />
				</Route>
			</Routes>
		</MemoryRouter>
	)
}

describe("RegionAllPage", () => {
	beforeEach(() => {
		vi.useFakeTimers()
		vi.setSystemTime(new Date("2026-01-01T00:00:00Z"))
	})

	afterEach(() => {
		vi.useRealTimers()
	})

	test("shows one heading per year with the right holidays under each", () => {
		renderRegionAllPage({
			region: "england-and-wales",
			data: sampleData,
		})

		const headings = screen.getAllByRole("heading", { level: 2 })
		expect(headings).toHaveLength(2)
		expect(headings[0]).toHaveTextContent("2026")
		expect(headings[1]).toHaveTextContent("2027")

		const section2026 = screen.getByRole("region", { name: /2026/i })
		expect(within(section2026).getByText("Christmas Day")).toBeInTheDocument()
		expect(within(section2026).getByText("Boxing Day")).toBeInTheDocument()
		expect(within(section2026).queryByText("New Year’s Day")).not.toBeInTheDocument()

		const section2027 = screen.getByRole("region", { name: /2027/i })
		expect(within(section2027).getByText("New Year’s Day")).toBeInTheDocument()
		expect(within(section2027).queryByText("Christmas Day")).not.toBeInTheDocument()
	})
})
