import { Link } from "react-router";
import type { BankHolidayEvent, Division } from "../data/api";
import { formatHolidayDate } from "../utils/formatData";

type UpcomingHolidaysProps = {
	region: Division;
	upcomingHolidays: BankHolidayEvent[];
	totalCount: number
}

export default function UpcomingHolidays({ region, upcomingHolidays, totalCount }: UpcomingHolidaysProps) {

	return (
		<section className="card" aria-labelledby="upcoming-heading">
			<h2 id="upcoming-heading">After that</h2>
			<ul className="holiday-list">
				{upcomingHolidays.map(holiday => (
					<li key={holiday.date}>
						<span>
							<span className="holiday-name">{holiday.title}</span>{' '}
							{holiday.notes && <span className="holiday-note">({holiday.notes})</span>}
						</span>
						<span className="holiday-date">{formatHolidayDate(holiday.date)}</span>
					</li>
				))}
			</ul>
			<p className="see-all">
				<Link to={`/${region}/all`} className="text-link">See all {totalCount} upcoming bank holidays</Link>
			</p>
		</section>
	)
}
