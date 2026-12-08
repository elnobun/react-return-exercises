import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import Region from "../components/Region";
import { divisionLabels } from "../data/api";

describe("Region", () => {
	test("calls onRegionChange once with 'scotland' when Scotland is selected", async () => {
		const user = userEvent.setup();
		const handleRegionChange = vi.fn();

		render(
			<Region
				region="england-and-wales"
				divisionLabels={divisionLabels}
				onRegionChange={handleRegionChange}
			/>
		);

		await user.selectOptions(screen.getByRole("combobox", { name: 'Region' }), "scotland");

		expect(handleRegionChange).toHaveBeenCalledTimes(1);
		expect(handleRegionChange).toHaveBeenCalledWith("scotland")
	})
})
