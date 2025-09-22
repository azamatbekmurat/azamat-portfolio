import React from "react";
import { render, screen } from "@testing-library/react";
import App from "../App";

test("renders header and sections", () => {
  render(<App />);
  expect(screen.getByText(/Azamat Bekmuratov/i)).toBeInTheDocument();
  expect(screen.getByText(/About/i)).toBeInTheDocument();
  expect(screen.getByText(/Experience/i)).toBeInTheDocument();
  expect(screen.getByText(/Projects/i)).toBeInTheDocument();
  expect(screen.getByText(/Get in Contact/i)).toBeInTheDocument();
});

test("has mailto link in contact", () => {
  render(<App />);
  const link = screen
    .getAllByRole("link")
    .find((a) => a.getAttribute("href")?.startsWith("mailto:"));
  expect(link).toBeTruthy();
});
