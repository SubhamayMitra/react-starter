import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";

import { useCloseOnEscape, useRestoreFocus } from "../../hooks/useOverlay";

import styles from "./Dropdown.module.scss";

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface DropdownProps {
  options: DropdownOption[];
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
}

const DROPDOWN_GAP = 4;

const getListboxStyle = (anchor: HTMLElement): React.CSSProperties => {
  const rect = anchor.getBoundingClientRect();
  return {
    top: rect.bottom + DROPDOWN_GAP,
    left: rect.left,
    width: rect.width,
  };
};

const Dropdown: React.FC<DropdownProps> = ({
  options,
  value,
  defaultValue = null,
  onChange,
  placeholder = "Select an option",
  label,
  error,
  disabled = false,
  id,
  className,
}) => {
  const generatedId = useId();
  const dropdownId = id ?? generatedId;
  const labelId = `${dropdownId}-label`;
  const listboxId = `${dropdownId}-listbox`;
  const errorId = `${dropdownId}-error`;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string | null>(
    defaultValue,
  );
  const selectedValue = isControlled ? value : internalValue;
  const selectedOption =
    options.find((option) => option.value === selectedValue) ?? null;

  const selectableValues = options
    .filter((option) => !option.disabled)
    .map((option) => option.value);

  const [isOpen, setIsOpen] = useState(false);
  const [activeValue, setActiveValue] = useState<string | null>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const optionRefs = useRef<Map<string, HTMLLIElement>>(new Map());

  const close = useCallback(() => setIsOpen(false), []);

  const openDropdown = useCallback(
    (focusValue?: string) => {
      const initial =
        focusValue ?? selectedOption?.value ?? selectableValues[0] ?? null;
      setActiveValue(initial);
      setIsOpen(true);
    },
    [selectedOption, selectableValues],
  );

  const selectOption = useCallback(
    (optionValue: string) => {
      if (!isControlled) {
        setInternalValue(optionValue);
      }
      onChange?.(optionValue);
      close();
    },
    [isControlled, onChange, close],
  );

  const moveActive = (direction: 1 | -1) => {
    if (selectableValues.length === 0) {
      return;
    }
    const currentIndex = selectableValues.indexOf(activeValue ?? "");
    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + direction + selectableValues.length) %
          selectableValues.length;
    const nextValue = selectableValues[nextIndex];
    if (nextValue === undefined) {
      return;
    }
    setActiveValue(nextValue);
    optionRefs.current.get(nextValue)?.focus();
  };

  const focusEdge = (edge: "first" | "last") => {
    const edgeValue =
      edge === "first"
        ? selectableValues[0]
        : selectableValues[selectableValues.length - 1];
    if (edgeValue === undefined) {
      return;
    }
    setActiveValue(edgeValue);
    optionRefs.current.get(edgeValue)?.focus();
  };

  useCloseOnEscape(isOpen, close, true);
  useRestoreFocus(isOpen, listRef);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        listRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      ) {
        return;
      }
      close();
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isOpen, close]);

  useEffect(() => {
    if (!isOpen || !triggerRef.current) {
      return;
    }
    setStyle(getListboxStyle(triggerRef.current));
  }, [isOpen]);

  const handleTriggerClick = () => {
    if (isOpen) {
      close();
    } else {
      openDropdown();
    }
  };

  const handleTriggerKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case "ArrowDown":
      case "Enter":
      case " ":
        event.preventDefault();
        openDropdown();
        break;
      case "ArrowUp":
        event.preventDefault();
        openDropdown(selectableValues[selectableValues.length - 1]);
        break;
      default:
        break;
    }
  };

  const handleListKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        moveActive(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        moveActive(-1);
        break;
      case "Home":
        event.preventDefault();
        focusEdge("first");
        break;
      case "End":
        event.preventDefault();
        focusEdge("last");
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (activeValue) {
          selectOption(activeValue);
        }
        break;
      case "Tab":
        close();
        break;
      default:
        break;
    }
  };

  return (
    <div className={clsx(styles.field, className)}>
      {label && (
        <label className={styles.label} id={labelId} htmlFor={dropdownId}>
          {label}
        </label>
      )}
      <button
        ref={triggerRef}
        type="button"
        id={dropdownId}
        className={clsx(
          styles.trigger,
          error && styles.invalid,
          isOpen && styles.open,
        )}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-describedby={error ? errorId : undefined}
        disabled={disabled}
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
      >
        <span
          className={clsx(styles.value, !selectedOption && styles.placeholder)}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span
          className={clsx(styles.icon, isOpen && styles.iconOpen)}
          aria-hidden="true"
        />
      </button>
      {error && (
        <p id={errorId} className={styles.errorText}>
          {error}
        </p>
      )}
      {isOpen &&
        createPortal(
          <ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-labelledby={label ? labelId : undefined}
            tabIndex={-1}
            className={styles.listbox}
            style={style}
            onKeyDown={handleListKeyDown}
          >
            {options.map((option) => {
              const isSelected = option.value === selectedValue;
              const isActive = option.value === activeValue;

              return (
                // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- keyboard selection (Enter/Space) is handled by the listbox's onKeyDown above
                <li
                  key={option.value}
                  ref={(node) => {
                    if (node) {
                      optionRefs.current.set(option.value, node);
                    } else {
                      optionRefs.current.delete(option.value);
                    }
                  }}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={option.disabled || undefined}
                  tabIndex={isActive ? 0 : -1}
                  className={clsx(
                    styles.option,
                    isSelected && styles.selected,
                    option.disabled && styles.disabled,
                  )}
                  onClick={() => !option.disabled && selectOption(option.value)}
                >
                  {option.label}
                </li>
              );
            })}
          </ul>,
          document.body,
        )}
    </div>
  );
};

export default Dropdown;
