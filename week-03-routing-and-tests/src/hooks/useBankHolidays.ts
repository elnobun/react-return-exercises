import { useEffect, useState } from "react"
import type { BankHolidaysResponse, BankHolidayState } from "../data/api"

export type UseBankHolidaysResult = {
	state: BankHolidayState;
	tryAgain: () => void;
}

export default function useBankHolidays(): UseBankHolidaysResult {
	const [state, setState] = useState<BankHolidayState>({ status: 'loading' })
	const [retryCount, setRetryCount] = useState(0)

	useEffect(() => {
		const controller = new AbortController()
		const signal = controller.signal

		async function fetchHolidays() {
			try {

				const response = await fetch("https://www.gov.uk/bank-holidays.json", { signal })

				if (!response.ok) {
					throw new Error(`Failed to fetch: ${response.status}`)
				}

				const responseJson: BankHolidaysResponse = await response.json()

				if (!signal.aborted) {
					setState({ status: 'success', data: responseJson })
				}

			} catch (error) {
				if (signal.aborted) return
				console.error(error)
				setState({ status: 'error' })
			}
		}

		fetchHolidays()

		return () => controller.abort()

	}, [retryCount])

	function tryAgain() {
		setState({ status: 'loading' })
		setRetryCount((retryCount) => retryCount + 1)
	}

	return { state, tryAgain }
}
