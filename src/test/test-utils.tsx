import { render } from "@testing-library/react";
import { ReactNode } from "react";

const AllProviders = ({ children }: { children: ReactNode }) => {
  return children;
};

export const customRender = (ui: React.ReactElement, options = {}) =>
  render(ui, { wrapper: AllProviders, ...options });
