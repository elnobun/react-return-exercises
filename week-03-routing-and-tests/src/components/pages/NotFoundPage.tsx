import { Link } from "react-router";

export default function NotFoundPage() {
	return (
		<>
			<title>Page not found: UK bank holidays</title>
			<h1>UK bank holidays</h1>
			<p className="page-intro">Upcoming bank holidays from GOV.UK, by region.</p>

			<section className="card" aria-labelledby="not-found-heading">
				<h2 id="not-found-heading">Region not found</h2>
				<p>There is no page for this address. Choose a region:</p>
				<ul className="region-links">
					<li><Link className="text-link" to="/england-and-wales">England and Wales</Link></li>
					<li><Link className="text-link" to="/scotland">Scotland</Link></li>
					<li><Link className="text-link" to="/northern-ireland">Northern Ireland</Link></li>
				</ul>
			</section>
		</>
	)
}
