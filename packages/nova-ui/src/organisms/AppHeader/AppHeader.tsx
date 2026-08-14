import React, { useId, useRef, useState } from "react";
import clsx from "clsx";

import Avatar from "../../atoms/Avatar";
import Button from "../../atoms/Button";
import Input from "../../atoms/Input";
import Drawer from "../../molecules/Drawer";
import Popover from "../../molecules/Popover";

import styles from "./AppHeader.module.scss";

export interface AppHeaderNavItem {
  label: string;
  href?: string;
  active?: boolean;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export interface AppHeaderCta {
  label: string;
  onClick?: () => void;
}

export interface AppHeaderSearch {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
}

export interface AppHeaderUserMenuItem {
  label: string;
  onClick: () => void;
}

export interface AppHeaderUser {
  name: string;
  avatarSrc?: string;
  menuItems: AppHeaderUserMenuItem[];
}

export interface AppHeaderProps {
  logo: React.ReactNode;
  logoHref?: string;
  navItems?: AppHeaderNavItem[];
  cta?: AppHeaderCta;
  search?: AppHeaderSearch;
  user?: AppHeaderUser;
  id?: string;
  className?: string;
}

// A single header that reflows itself across breakpoints (mobile-first CSS,
// no variant prop): a hamburger-triggered drawer holds nav/search/CTA on
// narrow viewports, then the same content moves inline as the viewport
// widens — covering the mobile, responsive-app, and marketing-site cases
// with one markup tree instead of three components.
const AppHeader: React.FC<AppHeaderProps> = ({
  logo,
  logoHref,
  navItems = [],
  cta,
  search,
  user,
  id,
  className,
}) => {
  const generatedId = useId();
  const headerId = id ?? generatedId;
  const drawerTitleId = `${headerId}-drawer-title`;
  const desktopSearchId = `${headerId}-search`;
  const drawerSearchId = `${headerId}-drawer-search`;

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userTriggerRef = useRef<HTMLButtonElement>(null);

  const hasNav = navItems.length > 0;

  const closeDrawer = () => setIsDrawerOpen(false);

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem(
      "search",
    ) as HTMLInputElement | null;
    search?.onSubmit?.(input?.value ?? "");
  };

  const selectMenuItem = (item: AppHeaderUserMenuItem) => {
    item.onClick();
    setIsUserMenuOpen(false);
  };

  const renderNavLink = (
    item: AppHeaderNavItem,
    linkClassName: string | undefined,
    onNavigate?: () => void,
  ) => (
    <a
      key={item.label}
      href={item.href ?? "#"}
      className={clsx(linkClassName, item.active && styles.navLinkActive)}
      aria-current={item.active ? "page" : undefined}
      onClick={(event) => {
        item.onClick?.(event);
        onNavigate?.();
      }}
    >
      {item.label}
    </a>
  );

  const searchForm = (formId: string, inputId: string) => (
    <form
      id={formId}
      role="search"
      className={styles.searchForm}
      onSubmit={handleSearchSubmit}
    >
      <Input
        id={inputId}
        name="search"
        type="search"
        aria-label="Search"
        placeholder={search?.placeholder ?? "Search"}
        value={search?.value}
        defaultValue={search?.defaultValue}
        onChange={(event) => search?.onChange?.(event.target.value)}
      />
    </form>
  );

  return (
    <header id={headerId} className={clsx(styles.header, className)}>
      <div className={styles.bar}>
        {hasNav && (
          <button
            type="button"
            className={styles.menuButton}
            aria-label={isDrawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={isDrawerOpen}
            aria-controls={drawerTitleId}
            onClick={() => setIsDrawerOpen((open) => !open)}
          >
            <span
              className={clsx(
                styles.hamburger,
                isDrawerOpen && styles.hamburgerOpen,
              )}
              aria-hidden="true"
            />
          </button>
        )}

        {logoHref ? (
          <a href={logoHref} className={styles.logo}>
            {logo}
          </a>
        ) : (
          <div className={styles.logo}>{logo}</div>
        )}

        {hasNav && (
          <nav className={styles.nav} aria-label="Primary">
            {navItems.map((item) => renderNavLink(item, styles.navLink))}
          </nav>
        )}

        <div className={styles.actions}>
          {search && (
            <div className={styles.search}>
              {searchForm(`${desktopSearchId}-form`, desktopSearchId)}
            </div>
          )}

          {cta && (
            <Button className={styles.cta} onClick={cta.onClick}>
              {cta.label}
            </Button>
          )}

          {user && (
            <div className={styles.userMenu}>
              <button
                ref={userTriggerRef}
                type="button"
                className={styles.avatarButton}
                aria-haspopup="menu"
                aria-expanded={isUserMenuOpen}
                aria-label={`${user.name} account menu`}
                onClick={() => setIsUserMenuOpen((open) => !open)}
              >
                <Avatar
                  name={user.name}
                  size="sm"
                  {...(user.avatarSrc ? { src: user.avatarSrc } : {})}
                />
              </button>
              <Popover
                isOpen={isUserMenuOpen}
                onClose={() => setIsUserMenuOpen(false)}
                anchorRef={userTriggerRef}
                placement="bottom"
                className={clsx(styles.userMenuPanel)}
              >
                <ul role="menu" className={styles.userMenuList}>
                  {user.menuItems.map((item) => (
                    <li role="none" key={item.label}>
                      <button
                        role="menuitem"
                        type="button"
                        className={styles.userMenuItem}
                        onClick={() => selectMenuItem(item)}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </Popover>
            </div>
          )}
        </div>
      </div>

      {hasNav && (
        <Drawer
          isOpen={isDrawerOpen}
          onClose={closeDrawer}
          title="Menu"
          side="left"
        >
          <nav aria-label="Primary" id={drawerTitleId}>
            <ul className={styles.drawerNavList}>
              {navItems.map((item) => (
                <li key={item.label}>
                  {renderNavLink(item, styles.drawerNavLink, closeDrawer)}
                </li>
              ))}
            </ul>
          </nav>

          {search && (
            <div className={styles.drawerSearch}>
              {searchForm(`${drawerSearchId}-form`, drawerSearchId)}
            </div>
          )}

          {cta && (
            <Button
              className={styles.drawerCta}
              onClick={() => {
                cta.onClick?.();
                closeDrawer();
              }}
            >
              {cta.label}
            </Button>
          )}
        </Drawer>
      )}
    </header>
  );
};

export default AppHeader;
