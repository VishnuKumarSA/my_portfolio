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

test("resume download links point to the resume in /public", () => {
  render(<App />);
  const links = screen.getAllByRole("link", { name: /download resume/i });
  expect(links.length).toBeGreaterThan(0);
  links.forEach((link) => expect(link).toHaveAttribute("href", "/Vishnukumar_Resume.pdf"));
});
