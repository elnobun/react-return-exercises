import { Navigate } from "react-router"

export default function RootRedirectPage() {
	return (
		<Navigate to="/england-and-wales" replace />
	)
}
