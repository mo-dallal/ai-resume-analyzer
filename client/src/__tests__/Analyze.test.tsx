import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Analyze from "../pages/Analyze";
import { AnalysisProvider } from "../hooks/useAnalysisStore";
import * as api from "../services/api";

function renderAnalyze() {
  return render(
    <MemoryRouter>
      <AnalysisProvider>
        <Analyze />
      </AnalysisProvider>
    </MemoryRouter>
  );
}

describe("Analyze page", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("disables the submit button until a file is selected", () => {
    renderAnalyze();
    expect(screen.getByRole("button", { name: /analyze resume/i })).toBeDisabled();
  });

  it("shows an error message when analysis fails", async () => {
    vi.spyOn(api, "analyzeResume").mockRejectedValue(
      new api.ApiRequestError("The analysis failed. Please try again.")
    );

    renderAnalyze();
    const file = new File(["resume content ".repeat(5)], "resume.txt", { type: "text/plain" });
    const input = screen.getByLabelText(/upload resume file/i).querySelector("input")!;
    await userEvent.upload(input, file);

    await userEvent.click(screen.getByRole("button", { name: /analyze resume/i }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/analysis failed/i);
    });
  });
});
