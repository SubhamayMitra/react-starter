// Local date-math helpers. No date library dependency — the component only
// ever needs calendar-grid arithmetic, which native Date covers.

export const startOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const startOfMonth = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), 1);

export const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export const isSameMonth = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

export const daysInMonth = (date: Date): number =>
  new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();

export const addDays = (date: Date, amount: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
};

// Clamps the day-of-month so e.g. Jan 31 - 1 month lands on Feb 28, not Mar 3.
export const addMonths = (date: Date, amount: number): Date => {
  const day = date.getDate();
  const result = new Date(date.getFullYear(), date.getMonth() + amount, 1);
  result.setDate(Math.min(day, daysInMonth(result)));
  return result;
};

export const addYears = (date: Date, amount: number): Date =>
  addMonths(date, amount * 12);

export const isBeforeDay = (a: Date, b: Date): boolean =>
  startOfDay(a).getTime() < startOfDay(b).getTime();

export const isAfterDay = (a: Date, b: Date): boolean =>
  startOfDay(a).getTime() > startOfDay(b).getTime();

export const isDateDisabled = (
  date: Date,
  minDate?: Date,
  maxDate?: Date,
): boolean =>
  (minDate !== undefined && isBeforeDay(date, minDate)) ||
  (maxDate !== undefined && isAfterDay(date, maxDate));

export const toDateKey = (date: Date): string =>
  `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

// Six-row-capable grid of a month's days, padded with `null` for the leading
// and trailing blank cells so every row has exactly 7 entries.
export const buildWeeks = (viewDate: Date): (Date | null)[][] => {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const total = daysInMonth(viewDate);

  const cells: (Date | null)[] = [
    ...Array<null>(firstWeekday).fill(null),
    ...Array.from({ length: total }, (_, i) => new Date(year, month, i + 1)),
  ];
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const weeks: (Date | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
};
