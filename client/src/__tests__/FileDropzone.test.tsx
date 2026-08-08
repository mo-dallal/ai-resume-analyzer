import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FileDropzone, { MAX_FILE_SIZE_BYTES } from "../components/FileDropzone";

function setup(overrides: Partial<React.ComponentProps<typeof FileDropzone>> = {}) {
  const onFileSelected = vi.fn();
  const setError = vi.fn();
  render(
    <FileDropzone
      file={null}
      onFileSelected={onFileSelected}
      error={null}
      setError={setError}
      {...overrides}
    />
  );
  return { onFileSelected, setError };
}

describe("FileDropzone", () => {
  it("shows the dropzone prompt when no file is selected", () => {
    setup();
    expect(screen.getByText(/drag & drop your resume here/i)).toBeInTheDocument();
  });

  it("accepts a valid PDF file via the hidden input", async () => {
    const { onFileSelected, setError } = setup();
    const file = new File(["%PDF-1.4 resume content"], "resume.pdf", { type: "application/pdf" });
    const input = screen.getByLabelText(/upload resume file/i).querySelector("input")!;

    await userEvent.upload(input, file);

    expect(onFileSelected).toHaveBeenCalledWith(file);
    expect(setError).toHaveBeenCalledWith(null);
  });

  it("rejects an unsupported file type", () => {
    const { onFileSelected, setError } = setup();
    const file = new File(["image data"], "photo.png", { type: "image/png" });
    const input = screen.getByLabelText(/upload resume file/i).querySelector("input")!;

    // fireEvent bypasses the input's `accept` filtering so we can exercise the
    // component's own fileFilter logic directly (userEvent.upload silently no-ops
    // for files that don't match `accept`, which isn't what we're testing here).
    fireEvent.change(input, { target: { files: [file] } });

    expect(onFileSelected).not.toHaveBeenCalled();
    expect(setError).toHaveBeenCalledWith(expect.stringMatching(/unsupported file type/i));
  });

  it("shows the selected file name and a remove button once a file is chosen", () => {
    const file = new File(["resume text"], "resume.docx", {
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    });
    setup({ file });

    expect(screen.getByText("resume.docx")).toBeInTheDocument();
    expect(screen.getByLabelText(/remove uploaded file/i)).toBeInTheDocument();
  });

  it("exposes the max file size limit used for validation", () => {
    expect(MAX_FILE_SIZE_BYTES).toBe(5 * 1024 * 1024);
  });
});
