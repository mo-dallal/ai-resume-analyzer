import { useCallback, useRef, useState } from "react";
import { File as FileIcon, Upload, X } from "lucide-react";
import { formatBytes } from "../utils/format";

const ACCEPTED_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
];
const ACCEPTED_EXTENSIONS = [".pdf", ".docx", ".txt"];
export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

interface FileDropzoneProps {
  file: File | null;
  onFileSelected: (file: File | null) => void;
  error: string | null;
  setError: (error: string | null) => void;
  disabled?: boolean;
}

function isAccepted(file: File): boolean {
  if (ACCEPTED_TYPES.includes(file.type)) return true;
  // Fall back to extension check since some browsers/OSes report empty mime types.
  return ACCEPTED_EXTENSIONS.some((ext) => file.name.toLowerCase().endsWith(ext));
}

export default function FileDropzone({ file, onFileSelected, error, setError, disabled }: FileDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateAndSet = useCallback(
    (candidate: File | undefined | null) => {
      if (!candidate) return;
      if (!isAccepted(candidate)) {
        setError("Unsupported file type. Please upload a PDF, DOCX, or TXT file.");
        return;
      }
      if (candidate.size === 0) {
        setError("That file appears to be empty.");
        return;
      }
      if (candidate.size > MAX_FILE_SIZE_BYTES) {
        setError(`File is too large. Maximum size is ${formatBytes(MAX_FILE_SIZE_BYTES)}.`);
        return;
      }
      setError(null);
      onFileSelected(candidate);
    },
    [onFileSelected, setError]
  );

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    validateAndSet(e.dataTransfer.files?.[0]);
  };

  if (file) {
    return (
      <div className="card flex items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-signal-50 text-signal-600">
            <FileIcon size={20} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">{file.name}</p>
            <p className="text-xs text-muted">{formatBytes(file.size)}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            onFileSelected(null);
            setError(null);
            if (inputRef.current) inputRef.current.value = "";
          }}
          disabled={disabled}
          aria-label="Remove uploaded file"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition hover:border-rose hover:text-rose disabled:opacity-40"
        >
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !disabled) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label="Upload resume file"
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl2 border-2 border-dashed px-6 py-14 text-center transition ${
          isDragging ? "border-signal-500 bg-signal-50" : "border-line bg-surface hover:border-ink/30"
        } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
      >
        <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-paper text-ink">
          <Upload size={20} />
        </span>
        <p className="font-medium text-ink">
          Drag & drop your resume here, or <span className="text-signal-600 underline">browse</span>
        </p>
        <p className="mt-2 text-sm text-muted">PDF, DOCX, or TXT — up to {formatBytes(MAX_FILE_SIZE_BYTES)}</p>
        <input
          ref={inputRef}
          type="file"
          className="sr-only"
          accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
          disabled={disabled}
          onChange={(e) => validateAndSet(e.target.files?.[0])}
        />
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-rose">
          {error}
        </p>
      )}
    </div>
  );
}
