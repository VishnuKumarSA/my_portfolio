import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the hero heading", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/vishnu kumar/i);
});

test("renders the work experience section", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /work experience/i })).toBeInTheDocument();
  expect(screen.getByText("Kliotech LLP", { exact: false })).toBeInTheDocument();
});
