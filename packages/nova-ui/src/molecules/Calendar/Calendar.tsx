import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import clsx from "clsx";

import {
  addDays,
  addMonths,
  addYears,
  buildWeeks,
  daysInMonth,
  isAfterDay,
  isBeforeDay,
  isDateDisabled,
  isSameDay,
  isSameMonth,
  startOfDay,
  startOfMonth,
  toDateKey,
} from "./dateUtils";
import styles from "./Calendar.module.scss";

type CalendarView = "day" | "year";

export interface CalendarProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  disabled?: boolean;
  id?: string;
  className?: string;
  "aria-label"?: string;
}

const WEEKDAY_REFERENCE = new Date(2023, 0, 1); // a Sunday
const YEAR_RANGE = 100;

const Calendar: React.FC<CalendarProps> = ({
  value,
  defaultValue = null,
  onChange,
  minDate,
  maxDate,
  disabled = false,
  id,
  className,
  "aria-label": ariaLabel = "Choose date",
}) => {
  const generatedId = useId();
  const calendarId = id ?? generatedId;
  const labelId = `${calendarId}-label`;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<Date | null>(defaultValue);
  const selectedValue = isControlled ? value : internalValue;

  const [viewDate, setViewDate] = useState(() =>
    startOfMonth(selectedValue ?? new Date()),
  );
  const [focusedDate, setFocusedDate] = useState(() =>
    startOfDay(selectedValue ?? new Date()),
  );
  const [view, setView] = useState<CalendarView>("day");

  // Keep the displayed month and roving focus in sync with a controlled
  // `value` prop change. Adjusted during render (React's recommended pattern
  // for derived state) rather than in an effect, so there is no extra commit.
  const [prevControlledValue, setPrevControlledValue] = useState(value);
  if (isControlled && value?.getTime() !== prevControlledValue?.getTime()) {
    setPrevControlledValue(value);
    if (value) {
      setViewDate(startOfMonth(value));
      setFocusedDate(startOfDay(value));
    }
  }

  const dayRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const yearRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const pendingFocusRef = useRef(false);

  useEffect(() => {
    if (!pendingFocusRef.current) {
      return;
    }
    pendingFocusRef.current = false;
    dayRefs.current.get(toDateKey(focusedDate))?.focus();
  }, [focusedDate, viewDate]);

  useEffect(() => {
    if (view !== "year") {
      return;
    }
    const targetYear = (selectedValue ?? viewDate).getFullYear();
    const target = yearRefs.current.get(targetYear);
    target?.scrollIntoView?.({ block: "center" });
  }, [view, selectedValue, viewDate]);

  const today = startOfDay(new Date());

  const weeks = useMemo(() => buildWeeks(viewDate), [viewDate]);

  const weekdayLabels = useMemo(() => {
    const short = new Intl.DateTimeFormat(undefined, { weekday: "short" });
    const long = new Intl.DateTimeFormat(undefined, { weekday: "long" });
    return Array.from({ length: 7 }, (_, i) => {
      const reference = addDays(WEEKDAY_REFERENCE, i);
      return {
        key: i,
        short: short.format(reference).slice(0, 2),
        full: long.format(reference),
      };
    });
  }, []);

  const monthYearLabel = useMemo(
    () =>
      new Intl.DateTimeFormat(undefined, {
        month: "long",
        year: "numeric",
      }).format(viewDate),
    [viewDate],
  );

  const years = useMemo(() => {
    const centerYear = new Date().getFullYear();
    return Array.from(
      { length: YEAR_RANGE * 2 + 1 },
      (_, i) => centerYear - YEAR_RANGE + i,
    );
  }, []);

  const prevMonthEnd = new Date(viewDate.getFullYear(), viewDate.getMonth(), 0);
  const nextMonthStart = new Date(
    viewDate.getFullYear(),
    viewDate.getMonth() + 1,
    1,
  );
  const isPrevMonthDisabled = minDate
    ? isBeforeDay(prevMonthEnd, minDate)
    : false;
  const isNextMonthDisabled = maxDate
    ? isAfterDay(nextMonthStart, maxDate)
    : false;

  const selectDate = (date: Date) => {
    if (disabled || isDateDisabled(date, minDate, maxDate)) {
      return;
    }
    const normalized = startOfDay(date);
    if (!isControlled) {
      setInternalValue(normalized);
    }
    onChange?.(normalized);
    setFocusedDate(normalized);
    if (!isSameMonth(normalized, viewDate)) {
      setViewDate(startOfMonth(normalized));
    }
  };

  const goToMonth = (amount: number) => {
    const next = addMonths(viewDate, amount);
    setViewDate(next);
    setFocusedDate((current) => {
      const clampedDay = Math.min(current.getDate(), daysInMonth(next));
      return new Date(next.getFullYear(), next.getMonth(), clampedDay);
    });
  };

  const moveFocus = (next: Date) => {
    setFocusedDate(next);
    if (!isSameMonth(next, viewDate)) {
      setViewDate(startOfMonth(next));
    }
    pendingFocusRef.current = true;
  };

  const handleGridKeyDown = (event: React.KeyboardEvent) => {
    let next: Date | null = null;
    switch (event.key) {
      case "ArrowRight":
        next = addDays(focusedDate, 1);
        break;
      case "ArrowLeft":
        next = addDays(focusedDate, -1);
        break;
      case "ArrowDown":
        next = addDays(focusedDate, 7);
        break;
      case "ArrowUp":
        next = addDays(focusedDate, -7);
        break;
      case "Home":
        next = addDays(focusedDate, -focusedDate.getDay());
        break;
      case "End":
        next = addDays(focusedDate, 6 - focusedDate.getDay());
        break;
      case "PageUp":
        next = event.shiftKey
          ? addYears(focusedDate, -1)
          : addMonths(focusedDate, -1);
        break;
      case "PageDown":
        next = event.shiftKey
          ? addYears(focusedDate, 1)
          : addMonths(focusedDate, 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        selectDate(focusedDate);
        return;
      default:
        return;
    }
    event.preventDefault();
    moveFocus(next);
  };

  const selectYear = (year: number) => {
    setViewDate((current) => new Date(year, current.getMonth(), 1));
    setFocusedDate(
      (current) => new Date(year, current.getMonth(), current.getDate()),
    );
    setView("day");
  };

  return (
    <div
      className={clsx(styles.calendar, className)}
      role="group"
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
    >
      <div className={styles.header}>
        <button
          type="button"
          id={labelId}
          className={styles.labelButton}
          aria-live="polite"
          disabled={disabled}
          onClick={() => setView(view === "day" ? "year" : "day")}
        >
          {monthYearLabel}
          <span
            className={clsx(styles.caret, view === "year" && styles.caretOpen)}
            aria-hidden="true"
          />
        </button>
        {view === "day" && (
          <div className={styles.navButtons}>
            <button
              type="button"
              className={styles.navButton}
              aria-label="Previous month"
              disabled={disabled || isPrevMonthDisabled}
              onClick={() => goToMonth(-1)}
            >
              <span className={styles.arrowLeft} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={styles.navButton}
              aria-label="Next month"
              disabled={disabled || isNextMonthDisabled}
              onClick={() => goToMonth(1)}
            >
              <span className={styles.arrowRight} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {view === "day" ? (
        <div
          role="grid"
          aria-labelledby={labelId}
          className={styles.grid}
          tabIndex={-1}
          onKeyDown={handleGridKeyDown}
        >
          <div role="row" className={styles.weekRow}>
            {weekdayLabels.map((weekday) => (
              <span
                key={weekday.key}
                role="columnheader"
                aria-label={weekday.full}
                className={styles.weekday}
              >
                {weekday.short}
              </span>
            ))}
          </div>
          {weeks.map((week, weekIndex) => (
            <div role="row" className={styles.weekRow} key={weekIndex}>
              {week.map((cellDate, cellIndex) => {
                if (!cellDate) {
                  return (
                    <span
                      key={cellIndex}
                      role="gridcell"
                      aria-hidden="true"
                      className={styles.emptyCell}
                    />
                  );
                }

                const isSelected = selectedValue
                  ? isSameDay(cellDate, selectedValue)
                  : false;
                const isToday = isSameDay(cellDate, today);
                const isFocused = isSameDay(cellDate, focusedDate);
                const isCellDisabled =
                  disabled || isDateDisabled(cellDate, minDate, maxDate);

                return (
                  <button
                    key={toDateKey(cellDate)}
                    ref={(node) => {
                      const key = toDateKey(cellDate);
                      if (node) {
                        dayRefs.current.set(key, node);
                      } else {
                        dayRefs.current.delete(key);
                      }
                    }}
                    type="button"
                    role="gridcell"
                    className={clsx(
                      styles.day,
                      isSelected && styles.selected,
                      isToday && !isSelected && styles.today,
                    )}
                    tabIndex={isFocused ? 0 : -1}
                    aria-selected={isSelected}
                    aria-current={isToday ? "date" : undefined}
                    disabled={isCellDisabled}
                    onClick={() => selectDate(cellDate)}
                  >
                    {cellDate.getDate()}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      ) : (
        <div
          role="listbox"
          aria-labelledby={labelId}
          className={styles.yearGrid}
        >
          {years.map((year) => {
            const isSelectedYear =
              (selectedValue ?? viewDate).getFullYear() === year;
            return (
              <button
                key={year}
                ref={(node) => {
                  if (node) {
                    yearRefs.current.set(year, node);
                  } else {
                    yearRefs.current.delete(year);
                  }
                }}
                type="button"
                role="option"
                aria-selected={isSelectedYear}
                className={clsx(
                  styles.yearOption,
                  isSelectedYear && styles.selected,
                )}
                disabled={disabled}
                onClick={() => selectYear(year)}
              >
                {year}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Calendar;
