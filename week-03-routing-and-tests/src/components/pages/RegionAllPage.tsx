import { Link, useOutletContext } from "react-router"
import { divisionLabels, type RegionOutletContext } from "../../data/api"
import { formatHolidayDate, getTodayISO } from "../../utils/formatData"
import { groupHolidaysByYear } from "../../utils/groupHolidays"

export default function RegionAllPage() {
	const { region, data } = useOutletContext<RegionOutletContext>()

	const todayISO = getTodayISO()
	const upcomingHolidays = data[region].events.filter(event => event.date >= todayISO)
	const groupedYears = groupHolidaysByYear(upcomingHolidays)

	return (
		<>
			<Link to={`/${region}`} className="text-link back-link">← Back to {divisionLabels[region]} overview</Link>
			{
				groupedYears.map(({ year, events }) => (
					<section key={year} className="card" aria-labelledby={`year-${year}`}>
						<h2 className="year-heading" id={`year-${year}`}>{year} <span className="year-count">{events.length} {events.length > 1 ? `holidays` : `holiday`}</span></h2>
						<ul className="holiday-list">
							{events.map((holiday) => (
								<li key={holiday.date}>
									<span>
										<span className="holiday-name">{holiday.title}</span>{' '}
										{holiday.notes && <span className="holiday-note">({holiday.notes})</span>}
									</span>
									<span className="holiday-date">{formatHolidayDate(holiday.date)}</span>
								</li>
							))}
						</ul>
					</section>
				))
			}
		</>
	)
}
