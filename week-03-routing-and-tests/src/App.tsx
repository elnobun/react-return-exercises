import { useState } from "react"
import { divisionLabels, type DateState, type Division } from "./data/api"
import LoadingStatus from "./components/LoadingStatus"
import ErrorStatus from "./components/ErrorStatus"
import { getTodayISO } from "./utils/formatData"
import Region from "./components/Region"
import NextHoliday from "./components/NextHoliday"
import UpcomingHolidays from "./components/UpcomingHolidays"
import CheckHolidayDate from "./components/CheckHolidayDate"
import { getDateState } from "./utils/dates"
import useBankHolidays from "./hooks/useBankHolidays"

export default function App() {

	const [submittedDate, setSubmittedDate] = useState<string | null>(null)
	const [region, setRegion] = useState<Division>("england-and-wales")
	const { state, tryAgain } = useBankHolidays()

	const todayISO = getTodayISO()

	const regionHolidays = state.status === 'success'
		? [...state.data[region].events].sort((a, b) => a.date.localeCompare(b.date))
		: []

	const upcomingHolidays = regionHolidays.filter(event => event.date >= todayISO)

	const nextHoliday = upcomingHolidays[0]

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
		<main className="page">
			<h1>UK bank holidays</h1>
			<p className="page-intro">Upcoming bank holidays from GOV.UK, by region.</p>

			{state.status === 'loading' ? (
				<LoadingStatus />
			) : state.status === 'error' ? (
				<ErrorStatus onTryAgain={tryAgain} />
			) : (
				<>
					<Region
						region={region}
						divisionLabels={divisionLabels}
						onRegionChange={setRegion}
					/>


					{nextHoliday && (
						<NextHoliday
							nextHoliday={nextHoliday}
							todayISO={todayISO}
						/>
					)}

					<UpcomingHolidays upcomingHolidays={upcomingHolidays} />

					<CheckHolidayDate
						dateState={dateState}
						region={region}
						divisionLabels={divisionLabels}
						onSubmit={handleSubmit}
						onDateClear={() => setSubmittedDate(null)}
					/>
				</>
			)}

		</main>
	)

}
