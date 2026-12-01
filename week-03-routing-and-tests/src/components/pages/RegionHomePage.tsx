import { useOutletContext } from "react-router"
import { divisionLabels, type DateState, type RegionOutletContext } from "../../data/api"
import { getTodayISO } from "../../utils/formatData"
import { useState } from "react"
import { getDateState } from "../../utils/dates"
import NextHoliday from "../NextHoliday"
import UpcomingHolidays from "../UpcomingHolidays"
import CheckHolidayDate from "../CheckHolidayDate"

export default function RegionHomePage() {
	const { region, data } = useOutletContext<RegionOutletContext>()
	const [submittedDate, setSubmittedDate] = useState<string | null>(null)

	const todayISO = getTodayISO()

	const regionHolidays = [...data[region].events].sort((a, b) => a.date.localeCompare(b.date))

	const upcomingHolidays = regionHolidays.filter(event => event.date >= todayISO)
	const nextHoliday = upcomingHolidays[0]
	const nextThreeHolidays = upcomingHolidays.slice(1, 4)

	const years = regionHolidays.map(event => Number(event.date.slice(0, 4)))
	const minYear = years.length ? Math.min(...years) : null
	const maxYear = years.length ? Math.max(...years) : null

	const dateState: DateState = getDateState(submittedDate, minYear, maxYear, regionHolidays)

	function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault()
		const rawDate = String(new FormData(e.currentTarget).get('date') ?? '')
		setSubmittedDate(rawDate)
	}

	return (
		<>
			{nextHoliday && (
				<NextHoliday
					nextHoliday={nextHoliday}
					todayISO={todayISO}
				/>
			)}

			<UpcomingHolidays upcomingHolidays={nextThreeHolidays} totalCount={upcomingHolidays.length} region={region} />

			<CheckHolidayDate
				dateState={dateState}
				region={region}
				divisionLabels={divisionLabels}
				onSubmit={handleSubmit}
				onDateClear={() => setSubmittedDate(null)}
			/>
		</>
	)
}
