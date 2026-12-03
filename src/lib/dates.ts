const format = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** "2026-12-03" -> "3 December 2026" */
export const formatDate = (iso: string) => format.format(new Date(`${iso}T00:00:00Z`));
