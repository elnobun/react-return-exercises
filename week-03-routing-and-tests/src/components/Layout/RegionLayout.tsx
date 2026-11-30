import { Outlet, useNavigate, useParams } from "react-router";
import { divisionLabels, type Division, type RegionOutletContext, } from "../../data/api";
import ErrorStatus from "../ErrorStatus";
import LoadingStatus from "../LoadingStatus";
import Region from "../Region";
import { isDivision } from "../../utils/divisions";
import NotFoundPage from "../pages/NotFoundPage";
import type { UseBankHolidaysResult } from "../../hooks/useBankHolidays";

type RegionLayoutProps = {
	bankHolidays: UseBankHolidaysResult
}

export default function RegionLayout({ bankHolidays }: RegionLayoutProps) {
	const { region } = useParams()
	const navigate = useNavigate()
	const { state, tryAgain } = bankHolidays

	if (!isDivision(region)) {
		return <NotFoundPage />
	}

	function handleRegionChange(newRegion: Division) {
		navigate(`/${newRegion}`)
	}

	return (
		<>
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
						onRegionChange={handleRegionChange}
					/>

					<Outlet context={{ region, data: state.data } satisfies RegionOutletContext} />
				</>
			)}
		</>
	)
}
