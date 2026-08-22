import React from "react";
import clsx from "clsx";

import styles from "./Breadcrumb.module.scss";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  // Collapses the middle items behind an ellipsis once there are more than
  // this many, keeping the first item and the tail of the trail visible.
  maxItems?: number;
  id?: string;
  className?: string;
}

type BreadcrumbEntry =
  | { type: "item"; item: BreadcrumbItem; isCurrent: boolean }
  | { type: "ellipsis" };

// Collapsing needs room for the first item, the ellipsis, and at least one
// trailing item, so it only kicks in once maxItems can fit all three.
const buildEntries = (
  items: BreadcrumbItem[],
  maxItems?: number,
): BreadcrumbEntry[] => {
  const lastIndex = items.length - 1;

  if (!maxItems || maxItems < 3 || maxItems >= items.length) {
    return items.map((item, index) => ({
      type: "item",
      item,
      isCurrent: index === lastIndex,
    }));
  }

  const tailCount = maxItems - 2;
  const tailStart = items.length - tailCount;
  const entries: BreadcrumbEntry[] = [
    { type: "item", item: items[0]!, isCurrent: lastIndex === 0 },
    { type: "ellipsis" },
  ];
  for (let index = tailStart; index <= lastIndex; index++) {
    entries.push({
      type: "item",
      item: items[index]!,
      isCurrent: index === lastIndex,
    });
  }
  return entries;
};

// A trail of ancestor pages leading to the current one. The last item
// renders as plain (non-link) text marked aria-current="page"; every other
// item renders as a link (mirrors AppHeader's nav item shape: `label`,
// optional `href`/`onClick`).
const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  maxItems,
  id,
  className,
}) => {
  if (items.length === 0) {
    return null;
  }

  const entries = buildEntries(items, maxItems);

  return (
    <nav
      aria-label="Breadcrumb"
      id={id}
      className={clsx(styles.breadcrumb, className)}
    >
      <ol className={styles.list}>
        {entries.map((entry, index) => (
          <li key={index} className={styles.item}>
            {entry.type === "ellipsis" ? (
              <span className={styles.ellipsis}>&hellip;</span>
            ) : entry.isCurrent ? (
              <span className={styles.current} aria-current="page">
                {entry.item.label}
              </span>
            ) : (
              <a
                href={entry.item.href ?? "#"}
                className={styles.link}
                onClick={entry.item.onClick}
              >
                {entry.item.label}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
