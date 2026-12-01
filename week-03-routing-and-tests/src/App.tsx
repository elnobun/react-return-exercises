import useBankHolidays from "./hooks/useBankHolidays"
import { Route, Routes } from "react-router"
import RootRedirectPage from "./components/pages/RootRedirectPage"
import NotFoundPage from "./components/pages/NotFoundPage"
import RegionLayout from "./components/Layout/RegionLayout"
import RegionHomePage from "./components/pages/RegionHomePage"
import RegionAllPage from "./components/pages/RegionAllPage"

export default function App() {

	const bankHolidays = useBankHolidays()

	return (
		<main className="page">
			<Routes>
				<Route path="/" element={<RootRedirectPage />} />
				<Route path="/:region" element={<RegionLayout bankHolidays={bankHolidays} />}>
					<Route index element={<RegionHomePage />} />
					<Route path="all" element={<RegionAllPage />} />
				</Route>
				<Route path="*" element={<NotFoundPage />} />
			</Routes>
		</main>
	)
}
