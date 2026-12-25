import type { Area, AreaId } from "@/lib/types";

export const AREAS: Area[] = [
  { id: "mirpur-12", name: "Mirpur-12", city: "Dhaka" },
  { id: "pallabi", name: "Pallabi", city: "Dhaka" },
  { id: "uttara-sector-18", name: "Uttara Sector 18", city: "Dhaka" },
];

export const AREA_IDS = AREAS.map((a) => a.id) as AreaId[];

const AREA_MAP = new Map<AreaId, Area>(AREAS.map((a) => [a.id, a]));

export function getArea(id: AreaId): Area | undefined {
  return AREA_MAP.get(id);
}

export function isAreaId(value: string): value is AreaId {
  return AREA_MAP.has(value as AreaId);
}
