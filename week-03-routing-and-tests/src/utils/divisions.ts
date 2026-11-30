import { divisionLabels, type Division } from "../data/api";

export function isDivision(value: string | undefined): value is Division {
	return value !== undefined && Object.hasOwn(divisionLabels, value)
}
