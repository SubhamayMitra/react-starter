import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App component", () => {
    test("renders the main heading", () => {
        render(<App />);
        expect(
            screen.getByRole("heading", {
                name: /Hello!! React \+ Webpack \+ TypeScript 🚀/i,
            })
        ).toBeInTheDocument();
    });

    test("renders the boilerplate project structure text", () => {
        render(<App />);
        expect(
            screen.getByText(/Boilerplate project structure/i)
        ).toBeInTheDocument();
    });

    test("renders the edit src/App.tsx instruction", () => {
        render(<App />);
        expect(
            screen.getByText(/Get started by editing/i)
        ).toBeInTheDocument();
        expect(
            screen.getByText(/src\/App\.tsx/i)
        ).toBeInTheDocument();
    });

    test("renders the happy coding message", () => {
        render(<App />);
        expect(screen.getByText(/Happy coding!/i)).toBeInTheDocument();
    });
});