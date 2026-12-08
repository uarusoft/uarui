"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { useRender } from "@base-ui/react/use-render";
import {
  CircleAlert,
  File as FileIconFallback,
  FileArchive,
  FileAudio,
  FileCode,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileVideo,
  Upload,
  X,
} from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* ───────────────────────────────────────────────────────────────────────────
 * Types & Context
 * ─────────────────────────────────────────────────────────────────────────── */

export type FileUploadMode = "single" | "multiple";
export type FileUploadFieldStatus = "default" | "error" | "warning" | "success";

export type FileUploadTransferStatus =
  | "idle"
  | "uploading"
  | "success"
  | "error";

export interface FileUploadTransferState {
  status: FileUploadTransferStatus;
  /** 0..100 for determinate progress; null or undefined during upload means indeterminate. */
  progress?: number | null;
  error?: string;
}

export interface FileUploadItemData {
  id: string;
  file: File;
  status: FileUploadTransferStatus;
  progress: number | null;
  error?: string;
}

export interface FileUploadOnUploadHelpers {
  onProgress: (file: File, progress: number | null) => void;
  onSuccess: (file: File) => void;
  onError: (file: File, message?: string) => void;
}

export type FileUploadErrorCode =
  | "file-too-large"
  | "file-invalid-type"
  | "too-many-files";

export interface FileUploadErrorItem {
  code: FileUploadErrorCode;
  file?: File;
  message: string;
}

export interface FileUploadState {
  files: FileUploadItemData[];
  isDragging: boolean;
  disabled: boolean;
  invalid: boolean;
  status: FileUploadFieldStatus;
  errors: FileUploadErrorItem[];
  mode: FileUploadMode;
}

export interface FileUploadActions {
  addFiles: (incoming: FileList | File[]) => void;
  removeFile: (id: string) => void;
  clearFiles: () => void;
  clearErrors: () => void;
  openFileDialog: () => void;
  setDragging: (dragging: boolean) => void;
  setFileState: (id: string, next: FileUploadTransferState) => void;
}

export interface FileUploadMeta {
  inputRef: React.RefObject<HTMLInputElement | null>;
  inputId: string;
  accept?: string;
  maxSize?: number;
  maxFiles?: number;
  name?: string;
  required?: boolean;
}

export interface FileUploadContextValue {
  state: FileUploadState;
  actions: FileUploadActions;
  meta: FileUploadMeta;
}

export const FileUploadContext =
  React.createContext<FileUploadContextValue | null>(null);

export function useFileUpload(): FileUploadContextValue {
  const context = React.use(FileUploadContext);
  if (!context) {
    throw new Error(
      "useFileUpload must be used within a <FileUploadProvider> or <FileUploadRoot>.",
    );
  }
  return context;
}

export interface FileUploadProviderProps {
  state: FileUploadState;
  actions: FileUploadActions;
  meta: FileUploadMeta;
  children: React.ReactNode;
}

export function FileUploadProvider({
  state,
  actions,
  meta,
  children,
}: FileUploadProviderProps) {
  const value = React.useMemo<FileUploadContextValue>(
    () => ({ state, actions, meta }),
    [state, actions, meta],
  );

  return <FileUploadContext value={value}>{children}</FileUploadContext>;
}

const FileUploadItemContext = React.createContext<FileUploadItemData | null>(
  null,
);

export function useFileUploadItem(): FileUploadItemData {
  const item = React.use(FileUploadItemContext);
  if (!item) {
    throw new Error(
      "useFileUploadItem must be used within a <FileUploadItem>.",
    );
  }
  return item;
}

/* ───────────────────────────────────────────────────────────────────────────
 * Helpers
 * ─────────────────────────────────────────────────────────────────────────── */

const SIZE_UNITS = ["B", "KB", "MB", "GB", "TB"] as const;

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const unitIndex = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    SIZE_UNITS.length - 1,
  );
  if (unitIndex === 0) {
    return `${Math.round(bytes)} B`;
  }
  const value = bytes / 1024 ** unitIndex;
  return `${Number(value.toFixed(1))} ${SIZE_UNITS[unitIndex]}`;
}

function clampProgress(progress: number | null | undefined): number | null {
  if (progress === null || progress === undefined || Number.isNaN(progress)) {
    return null;
  }
  return Math.max(0, Math.min(100, progress));
}

function FileUploadTransferMeta({
  status,
  progress,
  error,
  uploadingLabel = "Uploading…",
  fallbackError = "Failed",
}: {
  status: FileUploadTransferStatus;
  progress: number | null;
  error?: string;
  uploadingLabel?: string;
  fallbackError?: string;
}) {
  if (status === "uploading") {
    return (
      <span className="text-primary">
        {typeof progress === "number"
          ? ` · ${Math.round(progress)}%`
          : ` · ${uploadingLabel}`}
      </span>
    );
  }
  if (status === "error") {
    return (
      <span className="text-destructive">
        {` · ${error ?? fallbackError}`}
      </span>
    );
  }
  return null;
}

const fileIdMap = new WeakMap<File, string>();
let nextFileId = 0;

function getStableFileId(file: File): string {
  let id = fileIdMap.get(file);
  if (!id) {
    nextFileId += 1;
    id = `uarui-file-${nextFileId}`;
    fileIdMap.set(file, id);
  }
  return id;
}

function getFileFingerprint(file: File): string {
  return `${file.name}::${file.size}::${file.lastModified}`;
}

function isFileAccepted(file: File, accept?: string): boolean {
  if (!accept || !accept.trim()) return true;
  const tokens = accept
    .split(",")
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean);
  if (tokens.length === 0) return true;

  const fileName = file.name.toLowerCase();
  const mimeType = file.type.toLowerCase();

  for (const token of tokens) {
    if (token === "*/*") return true;
    if (token.startsWith(".")) {
      if (fileName.endsWith(token)) return true;
      continue;
    }
    if (token.endsWith("/*")) {
      const prefix = token.slice(0, -1);
      if (mimeType.startsWith(prefix)) return true;
      continue;
    }
    if (mimeType === token) return true;
  }

  return false;
}

function formatAcceptToken(token: string): string | null {
  const trimmed = token.trim().toLowerCase();
  if (!trimmed || trimmed === "*/*") return null;
  if (trimmed.startsWith(".")) return trimmed.slice(1).toUpperCase();
  if (trimmed === "image/*") return "Images";
  if (trimmed === "video/*") return "Video";
  if (trimmed === "audio/*") return "Audio";
  if (trimmed === "text/*") return "Text";
  if (trimmed === "application/pdf") return "PDF";
  if (trimmed === "text/csv") return "CSV";
  if (trimmed === "application/json") return "JSON";
  return token.trim();
}

function buildConstraintHint(
  meta: FileUploadMeta,
  mode: FileUploadMode,
): string | undefined {
  const parts: string[] = [];

  if (meta.accept) {
    const formatted = meta.accept
      .split(",")
      .map(formatAcceptToken)
      .filter((part): part is string => part !== null);
    if (formatted.length > 0) {
      parts.push(Array.from(new Set(formatted)).join(", "));
    }
  }

  if (meta.maxSize !== undefined) {
    parts.push(`Up to ${formatFileSize(meta.maxSize)}`);
  }

  if (mode === "multiple" && meta.maxFiles !== undefined) {
    parts.push(`Max ${meta.maxFiles} ${meta.maxFiles === 1 ? "file" : "files"}`);
  }

  return parts.length > 0 ? parts.join(" · ") : undefined;
}

const IMAGE_EXTENSIONS = new Set([
  "png",
  "jpg",
  "jpeg",
  "gif",
  "webp",
  "svg",
  "avif",
  "ico",
  "bmp",
]);
const VIDEO_EXTENSIONS = new Set(["mp4", "mov", "webm", "mkv", "avi", "m4v"]);
const AUDIO_EXTENSIONS = new Set(["mp3", "wav", "ogg", "flac", "aac", "m4a"]);
const SPREADSHEET_EXTENSIONS = new Set(["csv", "xls", "xlsx", "ods", "tsv"]);
const ARCHIVE_EXTENSIONS = new Set(["zip", "tar", "gz", "tgz", "rar", "7z"]);
const CODE_EXTENSIONS = new Set([
  "json",
  "js",
  "jsx",
  "ts",
  "tsx",
  "html",
  "css",
  "scss",
  "xml",
  "yaml",
  "yml",
  "py",
  "go",
  "rs",
  "sh",
  "sql",
]);
const TEXT_EXTENSIONS = new Set(["pdf", "txt", "md", "mdx", "doc", "docx", "rtf"]);

const SPREADSHEET_MIMES = new Set([
  "text/csv",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.oasis.opendocument.spreadsheet",
]);
const ARCHIVE_MIMES = new Set([
  "application/zip",
  "application/x-zip-compressed",
  "application/x-tar",
  "application/gzip",
  "application/x-rar-compressed",
  "application/x-7z-compressed",
]);
const CODE_MIMES = new Set([
  "application/json",
  "application/javascript",
  "application/typescript",
  "application/xml",
  "text/html",
  "text/css",
  "text/javascript",
]);

function getFileKind(file: File) {
  const mime = file.type.toLowerCase();
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";

  if (mime.startsWith("image/") || IMAGE_EXTENSIONS.has(ext)) return "image";
  if (mime.startsWith("video/") || VIDEO_EXTENSIONS.has(ext)) return "video";
  if (mime.startsWith("audio/") || AUDIO_EXTENSIONS.has(ext)) return "audio";
  if (SPREADSHEET_MIMES.has(mime) || SPREADSHEET_EXTENSIONS.has(ext)) {
    return "spreadsheet";
  }
  if (ARCHIVE_MIMES.has(mime) || ARCHIVE_EXTENSIONS.has(ext)) return "archive";
  if (CODE_MIMES.has(mime) || CODE_EXTENSIONS.has(ext)) return "code";
  if (
    mime === "application/pdf" ||
    mime.startsWith("text/") ||
    mime === "application/msword" ||
    mime ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    TEXT_EXTENSIONS.has(ext)
  ) {
    return "text";
  }
  return "file";
}

function ContextualFileIcon({
  file,
  className,
}: {
  file: File;
  className?: string;
}) {
  switch (getFileKind(file)) {
    case "image":
      return <FileImage className={className} aria-hidden="true" />;
    case "video":
      return <FileVideo className={className} aria-hidden="true" />;
    case "audio":
      return <FileAudio className={className} aria-hidden="true" />;
    case "spreadsheet":
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case "archive":
      return <FileArchive className={className} aria-hidden="true" />;
    case "code":
      return <FileCode className={className} aria-hidden="true" />;
    case "text":
      return <FileText className={className} aria-hidden="true" />;
    default:
      return <FileIconFallback className={className} aria-hidden="true" />;
  }
}

const INTERACTIVE_TARGET_SELECTOR =
  'button, a, input, select, textarea, [data-slot="file-upload-clear"], [data-slot="file-upload-item-delete"], [data-slot="file-upload-trigger"]';

function isNestedInteractiveTarget(
  target: EventTarget | null,
  currentTarget: EventTarget | null,
): boolean {
  if (!(target instanceof Element)) return false;
  const match = target.closest(INTERACTIVE_TARGET_SELECTOR);
  return match !== null && match !== currentTarget;
}

function hasDraggedFiles(e: React.DragEvent): boolean {
  return Array.from(e.dataTransfer?.types ?? []).includes("Files");
}

const FILE_UPLOAD_STATE_MAPPING = {
  dragging: (value: boolean) => (value ? { "data-dragging": "true" } : null),
  invalid: (value: boolean) => (value ? { "data-invalid": "true" } : null),
  disabled: (value: boolean) => (value ? { "data-disabled": "true" } : null),
  hasFiles: (value: boolean) => (value ? { "data-has-files": "true" } : null),
  fieldStatus: (value: FileUploadFieldStatus | undefined) =>
    value && value !== "default" ? { "data-field-status": value } : null,
};

function useFileDropSurface() {
  const { state, actions } = useFileUpload();
  const dragDepthRef = React.useRef(0);

  const surfaceProps: React.HTMLAttributes<HTMLElement> = {
    onClick: (e) => {
      if (state.disabled) return;
      if (isNestedInteractiveTarget(e.target, e.currentTarget)) return;
      actions.openFileDialog();
    },
    onKeyDown: (e) => {
      if (state.disabled) return;
      if (isNestedInteractiveTarget(e.target, e.currentTarget)) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        actions.openFileDialog();
      }
    },
    onDragEnter: (e) => {
      if (state.disabled || !hasDraggedFiles(e)) return;
      e.preventDefault();
      e.stopPropagation();
      dragDepthRef.current += 1;
      if (dragDepthRef.current === 1) {
        actions.setDragging(true);
      }
    },
    onDragOver: (e) => {
      if (state.disabled || !hasDraggedFiles(e)) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = "copy";
      }
    },
    onDragLeave: (e) => {
      if (state.disabled || !hasDraggedFiles(e)) return;
      e.preventDefault();
      e.stopPropagation();
      dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
      if (dragDepthRef.current === 0) {
        actions.setDragging(false);
      }
    },
    onDrop: (e) => {
      if (state.disabled || !hasDraggedFiles(e)) return;
      e.preventDefault();
      e.stopPropagation();
      dragDepthRef.current = 0;
      actions.setDragging(false);
      if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
        actions.addFiles(e.dataTransfer.files);
      }
    },
  };

  return surfaceProps;
}

/* ───────────────────────────────────────────────────────────────────────────
 * FileUploadRoot
 * ─────────────────────────────────────────────────────────────────────────── */

export interface FileUploadRootProps
  extends Omit<React.ComponentProps<"div">, "defaultValue"> {
  mode?: FileUploadMode;
  value?: File[];
  defaultValue?: File[];
  onValueChange?: (files: File[]) => void;
  onFileReject?: (errors: FileUploadErrorItem[]) => void;
  onUpload?: (
    files: File[],
    helpers: FileUploadOnUploadHelpers,
  ) => void | Promise<void>;
  getFileState?: (file: File) => FileUploadTransferState | undefined;
  accept?: string;
  maxSize?: number;
  maxFiles?: number;
  disabled?: boolean;
  invalid?: boolean;
  status?: FileUploadFieldStatus;
  id?: string;
  name?: string;
  required?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function FileUploadRoot({
  mode = "single",
  value,
  defaultValue,
  onValueChange,
  onFileReject,
  onUpload,
  getFileState,
  accept,
  maxSize,
  maxFiles,
  disabled = false,
  invalid = false,
  status = "default",
  id,
  name,
  required = false,
  className,
  children,
  ...props
}: FileUploadRootProps) {
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const generatedId = React.useId();
  const inputId = id ?? `uarui-file-upload-${generatedId}`;

  const isControlled = value !== undefined;
  const [uncontrolledFiles, setUncontrolledFiles] = React.useState<File[]>(
    () => defaultValue ?? [],
  );
  const [isDragging, setIsDragging] = React.useState(false);
  const [errors, setErrors] = React.useState<FileUploadErrorItem[]>([]);
  const [internalTransferStates, setInternalTransferStates] = React.useState<
    Record<string, FileUploadTransferState>
  >({});

  const liveIdsRef = React.useRef<Set<string>>(new Set());
  const batchCounterRef = React.useRef(0);
  const activeBatchRef = React.useRef<Map<string, number>>(new Map());

  const currentFiles = React.useMemo(
    () => (isControlled ? value : uncontrolledFiles),
    [isControlled, value, uncontrolledFiles],
  );

  const items = React.useMemo<FileUploadItemData[]>(
    () =>
      currentFiles.map((file) => {
        const fileId = getStableFileId(file);
        const transfer = getFileState?.(file) ?? internalTransferStates[fileId];
        const status = transfer?.status ?? "idle";
        const progress =
          transfer?.progress !== undefined
            ? clampProgress(transfer.progress)
            : status === "success"
              ? 100
              : null;

        return {
          id: fileId,
          file,
          status,
          progress,
          error: transfer?.error,
        };
      }),
    [currentFiles, getFileState, internalTransferStates],
  );

  React.useEffect(() => {
    liveIdsRef.current = new Set(items.map((item) => item.id));
  }, [items]);

  const commitFiles = React.useCallback(
    (nextFiles: File[]) => {
      if (!isControlled) {
        setUncontrolledFiles(nextFiles);
      }
      onValueChange?.(nextFiles);
    },
    [isControlled, onValueChange],
  );

  const runUploadBatch = React.useCallback(
    (newlyAdded: File[]) => {
      if (!onUpload || newlyAdded.length === 0) return;

      batchCounterRef.current += 1;
      const batchToken = batchCounterRef.current;
      const batchIds = newlyAdded.map(getStableFileId);

      for (const fileId of batchIds) {
        liveIdsRef.current.add(fileId);
        activeBatchRef.current.set(fileId, batchToken);
      }

      setInternalTransferStates((prev) => {
        const next = { ...prev };
        for (const fileId of batchIds) {
          next[fileId] = { status: "uploading", progress: null };
        }
        return next;
      });

      const isActiveForFile = (fileId: string) =>
        liveIdsRef.current.has(fileId) &&
        activeBatchRef.current.get(fileId) === batchToken;

      const helpers: FileUploadOnUploadHelpers = {
        onProgress: (file, progress) => {
          const fileId = getStableFileId(file);
          if (!isActiveForFile(fileId)) return;
          setInternalTransferStates((prev) => ({
            ...prev,
            [fileId]: {
              status: "uploading",
              progress: clampProgress(progress),
            },
          }));
        },
        onSuccess: (file) => {
          const fileId = getStableFileId(file);
          if (!isActiveForFile(fileId)) return;
          setInternalTransferStates((prev) => ({
            ...prev,
            [fileId]: { status: "success", progress: 100 },
          }));
        },
        onError: (file, message) => {
          const fileId = getStableFileId(file);
          if (!isActiveForFile(fileId)) return;
          setInternalTransferStates((prev) => ({
            ...prev,
            [fileId]: {
              status: "error",
              progress: null,
              error: message ?? "Upload failed",
            },
          }));
        },
      };

      void (async () => {
        try {
          await onUpload(newlyAdded, helpers);
          setInternalTransferStates((prev) => {
            let changed = false;
            const next = { ...prev };
            for (const fileId of batchIds) {
              if (!isActiveForFile(fileId)) continue;
              if (next[fileId]?.status === "uploading") {
                next[fileId] = { status: "success", progress: 100 };
                changed = true;
              }
            }
            return changed ? next : prev;
          });
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Upload failed";
          setInternalTransferStates((prev) => {
            let changed = false;
            const next = { ...prev };
            for (const fileId of batchIds) {
              if (!isActiveForFile(fileId)) continue;
              if (next[fileId]?.status === "uploading") {
                next[fileId] = {
                  status: "error",
                  progress: null,
                  error: errorMessage,
                };
                changed = true;
              }
            }
            return changed ? next : prev;
          });
        }
      })();
    },
    [onUpload],
  );

  const addFiles = React.useCallback(
    (incoming: FileList | File[]) => {
      if (disabled) return;
      const incomingFiles = Array.from(incoming);
      if (incomingFiles.length === 0) return;

      const validFiles: File[] = [];
      const rejectedErrors: FileUploadErrorItem[] = [];

      for (const file of incomingFiles) {
        if (!isFileAccepted(file, accept)) {
          rejectedErrors.push({
            code: "file-invalid-type",
            file,
            message: `${file.name} is not an accepted file type.`,
          });
          continue;
        }
        if (maxSize !== undefined && file.size > maxSize) {
          rejectedErrors.push({
            code: "file-too-large",
            file,
            message: `${file.name} exceeds the maximum size of ${formatFileSize(maxSize)}.`,
          });
          continue;
        }
        validFiles.push(file);
      }

      let newlyAdded: File[] = [];

      if (mode === "single") {
        if (validFiles.length > 0) {
          const nextFile = validFiles[0];
          const nextId = getStableFileId(nextFile);
          for (const item of items) {
            if (item.id !== nextId) {
              liveIdsRef.current.delete(item.id);
              activeBatchRef.current.delete(item.id);
            }
          }
          setInternalTransferStates((prev) => {
            if (Object.keys(prev).length === 0) return prev;
            return {};
          });
          newlyAdded = [nextFile];
          commitFiles(newlyAdded);
        }
      } else {
        const seen = new Set(currentFiles.map(getFileFingerprint));
        const dedupedValid: File[] = [];

        for (const file of validFiles) {
          const fingerprint = getFileFingerprint(file);
          if (seen.has(fingerprint)) continue;
          seen.add(fingerprint);
          dedupedValid.push(file);
        }

        let filesToAdd = dedupedValid;
        if (maxFiles !== undefined) {
          const remaining = Math.max(0, maxFiles - currentFiles.length);
          if (dedupedValid.length > remaining) {
            const overflow = dedupedValid.slice(remaining);
            filesToAdd = dedupedValid.slice(0, remaining);
            rejectedErrors.push({
              code: "too-many-files",
              ...(overflow.length === 1 ? { file: overflow[0] } : {}),
              message: `Maximum of ${maxFiles} ${maxFiles === 1 ? "file" : "files"} allowed.`,
            });
          }
        }

        if (filesToAdd.length > 0) {
          newlyAdded = filesToAdd;
          commitFiles([...currentFiles, ...filesToAdd]);
        }
      }

      if (newlyAdded.length > 0) {
        runUploadBatch(newlyAdded);
      }

      if (rejectedErrors.length > 0) {
        setErrors(rejectedErrors);
        onFileReject?.(rejectedErrors);
      } else {
        setErrors([]);
      }
    },
    [
      accept,
      commitFiles,
      currentFiles,
      disabled,
      items,
      maxFiles,
      maxSize,
      mode,
      onFileReject,
      runUploadBatch,
    ],
  );

  const removeFile = React.useCallback(
    (targetId: string) => {
      if (disabled) return;
      liveIdsRef.current.delete(targetId);
      activeBatchRef.current.delete(targetId);
      setInternalTransferStates((prev) => {
        if (!(targetId in prev)) return prev;
        const next = { ...prev };
        delete next[targetId];
        return next;
      });
      const nextFiles = items
        .filter((item) => item.id !== targetId)
        .map((item) => item.file);
      commitFiles(nextFiles);
    },
    [commitFiles, disabled, items],
  );

  const clearFiles = React.useCallback(() => {
    if (disabled) return;
    liveIdsRef.current.clear();
    activeBatchRef.current.clear();
    setInternalTransferStates({});
    commitFiles([]);
    setErrors([]);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }, [commitFiles, disabled]);

  const setFileState = React.useCallback(
    (targetId: string, next: FileUploadTransferState) => {
      if (!liveIdsRef.current.has(targetId)) return;
      setInternalTransferStates((prev) => ({
        ...prev,
        [targetId]: {
          status: next.status,
          progress:
            next.progress !== undefined
              ? clampProgress(next.progress)
              : next.status === "success"
                ? 100
                : null,
          error: next.error,
        },
      }));
    },
    [],
  );

  const clearErrors = React.useCallback(() => {
    setErrors([]);
  }, []);

  const openFileDialog = React.useCallback(() => {
    if (disabled) return;
    inputRef.current?.click();
  }, [disabled]);

  const effectiveStatus: FileUploadFieldStatus =
    status !== "default" ? status : invalid ? "error" : "default";
  const effectiveInvalid = invalid || effectiveStatus === "error";

  const state = React.useMemo<FileUploadState>(
    () => ({
      files: items,
      isDragging,
      disabled,
      invalid: effectiveInvalid,
      status: effectiveStatus,
      errors,
      mode,
    }),
    [
      disabled,
      effectiveInvalid,
      effectiveStatus,
      errors,
      isDragging,
      items,
      mode,
    ],
  );

  const actions = React.useMemo<FileUploadActions>(
    () => ({
      addFiles,
      removeFile,
      clearFiles,
      clearErrors,
      openFileDialog,
      setDragging: setIsDragging,
      setFileState,
    }),
    [
      addFiles,
      clearErrors,
      clearFiles,
      openFileDialog,
      removeFile,
      setFileState,
    ],
  );

  const meta = React.useMemo<FileUploadMeta>(
    () => ({
      inputRef,
      inputId,
      accept,
      maxSize,
      maxFiles,
      name,
      required,
    }),
    [accept, inputId, maxFiles, maxSize, name, required],
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(e.target.files);
    }
    e.target.value = "";
  };

  return (
    <FileUploadProvider state={state} actions={actions} meta={meta}>
      <div
        data-slot="file-upload"
        data-mode={mode}
        data-disabled={disabled || undefined}
        data-invalid={effectiveInvalid || undefined}
        data-field-status={
          effectiveStatus !== "default" ? effectiveStatus : undefined
        }
        data-dragging={isDragging || undefined}
        data-has-files={items.length > 0 || undefined}
        className={cn("w-full", className)}
        {...props}
      >
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          name={name}
          accept={accept}
          multiple={mode === "multiple"}
          disabled={disabled}
          required={required}
          tabIndex={-1}
          aria-hidden="true"
          className="sr-only"
          onChange={handleInputChange}
        />
        {children}
      </div>
    </FileUploadProvider>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * FileUploadInput (Format 1 — 44px Control)
 * ─────────────────────────────────────────────────────────────────────────── */

export interface FileUploadInputProps extends useRender.ComponentProps<"div"> {
  placeholder?: string;
  browseLabel?: string;
  clearLabel?: string;
  uploadingLabel?: string;
  selectedCountLabel?: (count: number) => string;
}

const defaultSelectedCountLabel = (count: number) =>
  `${count} ${count === 1 ? "file" : "files"}`;

export function FileUploadInput({
  placeholder,
  browseLabel = "Browse",
  clearLabel = "Clear file",
  uploadingLabel = "Uploading…",
  selectedCountLabel = defaultSelectedCountLabel,
  className,
  render,
  ref,
  children,
  ...props
}: FileUploadInputProps) {
  const { state, actions } = useFileUpload();
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const surfaceProps = useFileDropSurface();

  const selectedItem = state.files[0];
  const isSingleSelected = state.mode === "single" && selectedItem !== undefined;

  const defaultContent = isSingleSelected ? (
    <>
      <ContextualFileIcon
        file={selectedItem.file}
        className="size-4 shrink-0 text-primary"
      />
      <span className="min-w-0 flex-1 truncate text-[14px] font-medium text-foreground">
        {selectedItem.file.name}
      </span>
      <span className="shrink-0 font-mono text-[12px] tabular-nums text-muted-foreground">
        {formatFileSize(selectedItem.file.size)}
        <FileUploadTransferMeta
          status={selectedItem.status}
          progress={selectedItem.progress}
          error={selectedItem.error}
          uploadingLabel={uploadingLabel}
        />
      </span>
      <FileUploadItemStatus
        status={selectedItem.status}
        progress={selectedItem.progress}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        data-slot="file-upload-clear"
        disabled={state.disabled}
        aria-label={clearLabel}
        className="size-7 -mr-1.5 rounded-[6px] text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        onClick={(e) => {
          e.stopPropagation();
          actions.clearFiles();
          containerRef.current?.focus();
        }}
      >
        <X className="size-3.5" aria-hidden="true" />
      </Button>
      <FileUploadItemProgress
        status={selectedItem.status}
        value={selectedItem.progress}
      />
    </>
  ) : (
    <>
      <Upload
        className="size-4 shrink-0 text-muted-foreground"
        aria-hidden="true"
      />
      <span className="min-w-0 flex-1 truncate text-muted-foreground/75">
        {placeholder ??
          (state.mode === "single" ? "Choose a file..." : "Choose files...")}
      </span>
      {state.mode === "multiple" && state.files.length > 0 && (
        <span className="shrink-0 rounded-full border border-border bg-surface px-2 py-0.5 font-mono text-[11.5px] font-medium tabular-nums text-foreground">
          {selectedCountLabel(state.files.length)}
        </span>
      )}
      <span className="shrink-0 rounded-[6px] border border-border bg-surface px-2 py-0.5 text-[12px] font-medium text-foreground">
        {browseLabel}
      </span>
    </>
  );

  return useRender({
    defaultTagName: "div",
    ref: ref ? [containerRef, ref] : containerRef,
    state: {
      slot: "file-upload-input",
      mode: state.mode,
      dragging: state.isDragging,
      invalid: state.invalid,
      disabled: state.disabled,
      hasFiles: state.files.length > 0,
      fieldStatus: state.status,
      status: isSingleSelected ? selectedItem.status : undefined,
    },
    stateAttributesMapping: FILE_UPLOAD_STATE_MAPPING,
    props: mergeProps<"div">(
      surfaceProps,
      {
        role: "button",
        tabIndex: state.disabled ? -1 : 0,
        "aria-disabled": state.disabled || undefined,
        "aria-invalid": state.invalid || undefined,
        className: cn(
          "relative flex h-[44px] w-full items-center gap-2.5 overflow-hidden rounded-sm border border-input bg-background px-3.5 text-[15px] text-foreground cursor-pointer select-none outline-none transition-[border-color,background-color,box-shadow] duration-[180ms] ease-uaru motion-reduce:transition-none hover:border-border-strong focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20 data-[dragging=true]:border-primary data-[dragging=true]:bg-primary/[0.04] data-[dragging=true]:ring-2 data-[dragging=true]:ring-ring/20 data-[invalid=true]:border-destructive data-[invalid=true]:ring-2 data-[invalid=true]:ring-destructive/20 data-[field-status=error]:border-destructive data-[field-status=error]:focus-visible:border-destructive data-[field-status=error]:focus-visible:ring-2 data-[field-status=error]:focus-visible:ring-destructive/20 data-[field-status=warning]:border-amber-500/80 data-[field-status=warning]:hover:border-amber-600 data-[field-status=warning]:focus-visible:border-amber-600 data-[field-status=warning]:focus-visible:ring-2 data-[field-status=warning]:focus-visible:ring-amber-500/20 data-[field-status=success]:border-emerald-600/70 data-[field-status=success]:hover:border-emerald-700 data-[field-status=success]:focus-visible:border-emerald-700 data-[field-status=success]:focus-visible:ring-2 data-[field-status=success]:focus-visible:ring-emerald-600/20 data-[status=error]:border-destructive/50 data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50",
          className,
        ),
        children: children !== undefined ? children : defaultContent,
      },
      props,
    ),
    render,
  });
}

/* ───────────────────────────────────────────────────────────────────────────
 * FileUploadDropzone (Format 2 — Dashed Drag-and-Drop Area)
 * ─────────────────────────────────────────────────────────────────────────── */

export interface FileUploadDropzoneProps
  extends useRender.ComponentProps<"div"> {
  title?: string;
  description?: string;
  draggingLabel?: string;
  replaceLabel?: string;
  clearLabel?: string;
  uploadingLabel?: string;
  children?: React.ReactNode;
}

export function FileUploadDropzone({
  title,
  description,
  draggingLabel = "Drop to upload",
  replaceLabel = "Click or drop a new file to replace",
  clearLabel = "Clear file",
  uploadingLabel = "Uploading…",
  children,
  className,
  render,
  ref,
  ...props
}: FileUploadDropzoneProps) {
  const { state, actions, meta } = useFileUpload();
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const surfaceProps = useFileDropSurface();

  const selectedItem = state.files[0];
  const isSingleSelected = state.mode === "single" && selectedItem !== undefined;
  const hint = description ?? buildConstraintHint(meta, state.mode);

  const defaultContent = isSingleSelected ? (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        data-slot="file-upload-clear"
        disabled={state.disabled}
        aria-label={clearLabel}
        className="absolute top-2.5 right-2.5 size-7 rounded-[6px] text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        onClick={(e) => {
          e.stopPropagation();
          actions.clearFiles();
          containerRef.current?.focus();
        }}
      >
        <X className="size-3.5" aria-hidden="true" />
      </Button>
      <div
        className={cn(
          "flex size-10 items-center justify-center rounded-sm border transition-colors duration-[180ms] ease-uaru motion-reduce:transition-none",
          selectedItem.status === "uploading" &&
            "border-primary/25 bg-primary/[0.04]",
          selectedItem.status === "success" &&
            "border-emerald-600/20 bg-emerald-500/[0.08]",
          selectedItem.status === "error" &&
            "border-destructive/25 bg-destructive/[0.06]",
          selectedItem.status === "idle" && "border-border bg-card text-primary",
        )}
      >
        {selectedItem.status === "uploading" ? (
          <FileUploadItemStatus
            status="uploading"
            progress={selectedItem.progress}
          />
        ) : selectedItem.status === "success" ? (
          <FileUploadItemStatus
            status="success"
            progress={100}
            className="bg-transparent"
          />
        ) : selectedItem.status === "error" ? (
          <FileUploadItemStatus
            status="error"
            progress={null}
            className="bg-transparent"
          />
        ) : (
          <ContextualFileIcon file={selectedItem.file} className="size-4.5" />
        )}
      </div>
      <div className="flex max-w-full flex-col items-center gap-0.5 px-6">
        <span className="max-w-full truncate text-[14px] font-medium text-foreground">
          {selectedItem.file.name}
        </span>
        <span className="text-[12.5px] text-muted-foreground">
          <span className="font-mono tabular-nums">
            {formatFileSize(selectedItem.file.size)}
          </span>
          {selectedItem.status === "uploading" ||
          selectedItem.status === "error" ? (
            <FileUploadTransferMeta
              status={selectedItem.status}
              progress={selectedItem.progress}
              error={selectedItem.error}
              uploadingLabel={uploadingLabel}
              fallbackError="Upload failed"
            />
          ) : (
            <>
              {" · "}
              {replaceLabel}
            </>
          )}
        </span>
      </div>
      <FileUploadItemProgress
        status={selectedItem.status}
        value={selectedItem.progress}
      />
    </>
  ) : (
    <>
      <div
        className={cn(
          "flex size-10 items-center justify-center rounded-sm border border-border bg-card text-muted-foreground transition-colors duration-[180ms] ease-uaru motion-reduce:transition-none",
          state.isDragging && "border-primary/30 text-primary",
        )}
      >
        <Upload className="size-4.5" aria-hidden="true" />
      </div>
      <div className="flex flex-col items-center gap-0.5">
        <p className="m-0 text-[14px] font-medium text-foreground">
          {state.isDragging
            ? draggingLabel
            : (title ??
              (state.mode === "single"
                ? "Drop file here or click to browse"
                : "Drop files here or click to browse"))}
        </p>
        {hint && (
          <p className="m-0 text-[12.5px] text-muted-foreground">{hint}</p>
        )}
      </div>
    </>
  );

  return useRender({
    defaultTagName: "div",
    ref: ref ? [containerRef, ref] : containerRef,
    state: {
      slot: "file-upload-dropzone",
      mode: state.mode,
      dragging: state.isDragging,
      invalid: state.invalid,
      disabled: state.disabled,
      hasFiles: state.files.length > 0,
      fieldStatus: state.status,
      status: isSingleSelected ? selectedItem.status : undefined,
    },
    stateAttributesMapping: FILE_UPLOAD_STATE_MAPPING,
    props: mergeProps<"div">(
      surfaceProps,
      {
        role: "button",
        tabIndex: state.disabled ? -1 : 0,
        "aria-disabled": state.disabled || undefined,
        "aria-invalid": state.invalid || undefined,
        className: cn(
          "relative flex w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-md border border-dashed border-border-strong bg-background/80 p-6 text-center cursor-pointer select-none outline-none transition-[border-color,background-color,box-shadow] duration-[180ms] ease-uaru motion-reduce:transition-none hover:border-foreground/35 hover:bg-surface/40 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20 data-[dragging=true]:border-primary data-[dragging=true]:bg-primary/[0.05] data-[dragging=true]:ring-2 data-[dragging=true]:ring-ring/20 data-[invalid=true]:border-destructive data-[invalid=true]:ring-2 data-[invalid=true]:ring-destructive/20 data-[field-status=error]:border-destructive data-[field-status=error]:focus-visible:border-destructive data-[field-status=error]:focus-visible:ring-2 data-[field-status=error]:focus-visible:ring-destructive/20 data-[field-status=warning]:border-amber-500/80 data-[field-status=warning]:hover:border-amber-600 data-[field-status=warning]:focus-visible:border-amber-600 data-[field-status=warning]:focus-visible:ring-2 data-[field-status=warning]:focus-visible:ring-amber-500/20 data-[field-status=success]:border-emerald-600/70 data-[field-status=success]:hover:border-emerald-700 data-[field-status=success]:focus-visible:border-emerald-700 data-[field-status=success]:focus-visible:ring-2 data-[field-status=success]:focus-visible:ring-emerald-600/20 data-[status=error]:border-destructive/45 data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50",
          className,
        ),
        children:
          children !== undefined && children !== null
            ? children
            : defaultContent,
      },
      props,
    ),
    render,
  });
}

/* ───────────────────────────────────────────────────────────────────────────
 * FileUploadTrigger
 * ─────────────────────────────────────────────────────────────────────────── */

export type FileUploadTriggerProps = useRender.ComponentProps<"button">;

export function FileUploadTrigger({
  render,
  ...props
}: FileUploadTriggerProps) {
  const { state, actions } = useFileUpload();

  return useRender({
    defaultTagName: "button",
    state: {
      slot: "file-upload-trigger",
      disabled: state.disabled,
    },
    stateAttributesMapping: FILE_UPLOAD_STATE_MAPPING,
    props: mergeProps<"button">(
      {
        type: render ? undefined : "button",
        disabled: state.disabled,
        onClick: (e) => {
          e.stopPropagation();
          actions.openFileDialog();
        },
      },
      props,
    ),
    render,
  });
}

/* ───────────────────────────────────────────────────────────────────────────
 * FileUploadList & Item Subcomponents
 * ─────────────────────────────────────────────────────────────────────────── */

export interface FileUploadListProps
  extends Omit<React.ComponentProps<"ul">, "children"> {
  children?:
    | React.ReactNode
    | ((items: FileUploadItemData[]) => React.ReactNode);
}

export function FileUploadList({
  className,
  children,
  ...props
}: FileUploadListProps) {
  const { state } = useFileUpload();

  if (state.files.length === 0) return null;

  return (
    <ul
      data-slot="file-upload-list"
      role="list"
      className={cn("mt-2.5 flex flex-col gap-1.5", className)}
      {...props}
    >
      {typeof children === "function"
        ? children(state.files)
        : (children ??
          state.files.map((item) => (
            <FileUploadItem key={item.id} value={item}>
              <FileUploadItemIcon />
              <FileUploadItemMetadata>
                <FileUploadItemName />
                <FileUploadItemSize />
              </FileUploadItemMetadata>
              <FileUploadItemStatus />
              <FileUploadItemDelete />
              <FileUploadItemProgress />
            </FileUploadItem>
          )))}
    </ul>
  );
}

export interface FileUploadItemProps
  extends Omit<useRender.ComponentProps<"li">, "value"> {
  value: FileUploadItemData;
}

export function FileUploadItem({
  value,
  className,
  render,
  ...props
}: FileUploadItemProps) {
  const rendered = useRender({
    defaultTagName: "li",
    state: {
      slot: "file-upload-item",
      status: value.status,
    },
    props: mergeProps<"li">(
      {
        className: cn(
          "uaru-upload-item-enter relative flex items-center gap-3 overflow-hidden rounded-sm border border-border bg-card px-3 py-2 transition-colors duration-[180ms] ease-uaru hover:border-border-strong data-[status=error]:border-destructive/35",
          className,
        ),
      },
      props,
    ),
    render,
  });

  return <FileUploadItemContext value={value}>{rendered}</FileUploadItemContext>;
}

export type FileUploadItemIconProps = React.ComponentProps<"div">;

export function FileUploadItemIcon({
  className,
  children,
  ...props
}: FileUploadItemIconProps) {
  const item = useFileUploadItem();

  return (
    <div
      data-slot="file-upload-item-icon"
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-[6px] border border-border bg-surface/70 text-muted-foreground",
        className,
      )}
      {...props}
    >
      {children ?? <ContextualFileIcon file={item.file} className="size-4" />}
    </div>
  );
}

export type FileUploadItemMetadataProps = React.ComponentProps<"div">;

export function FileUploadItemMetadata({
  className,
  ...props
}: FileUploadItemMetadataProps) {
  return (
    <div
      data-slot="file-upload-item-metadata"
      className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)}
      {...props}
    />
  );
}

export type FileUploadItemNameProps = React.ComponentProps<"span">;

export function FileUploadItemName({
  className,
  children,
  ...props
}: FileUploadItemNameProps) {
  const item = useFileUploadItem();

  return (
    <span
      data-slot="file-upload-item-name"
      className={cn(
        "truncate text-[13.5px] leading-tight font-medium text-foreground",
        className,
      )}
      {...props}
    >
      {children ?? item.file.name}
    </span>
  );
}

export interface FileUploadItemSizeProps extends React.ComponentProps<"span"> {
  uploadingLabel?: string;
}

export function FileUploadItemSize({
  uploadingLabel = "Uploading…",
  className,
  children,
  ...props
}: FileUploadItemSizeProps) {
  const item = useFileUploadItem();

  return (
    <span
      data-slot="file-upload-item-size"
      className={cn(
        "font-mono text-[11.5px] leading-tight tabular-nums text-muted-foreground",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          {formatFileSize(item.file.size)}
          <FileUploadTransferMeta
            status={item.status}
            progress={item.progress}
            error={item.error}
            uploadingLabel={uploadingLabel}
          />
        </>
      )}
    </span>
  );
}

export interface FileUploadItemStatusProps
  extends React.ComponentProps<"span"> {
  status?: FileUploadTransferStatus;
  progress?: number | null;
  uploadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
}

export function FileUploadItemStatus({
  status,
  progress,
  uploadingLabel = "Uploading",
  successLabel = "Uploaded",
  errorLabel = "Upload failed",
  className,
  ...props
}: FileUploadItemStatusProps) {
  const item = React.use(FileUploadItemContext);
  const effectiveStatus = status ?? item?.status ?? "idle";
  const effectiveProgress =
    progress !== undefined ? progress : (item?.progress ?? null);

  if (effectiveStatus === "idle") return null;

  if (effectiveStatus === "uploading") {
    if (typeof effectiveProgress === "number") {
      const clamped = Math.max(0, Math.min(100, effectiveProgress));
      return (
        <span
          role="status"
          aria-label={`${uploadingLabel} ${Math.round(clamped)}%`}
          data-slot="file-upload-item-status"
          data-status="uploading"
          className={cn(
            "inline-flex size-4 shrink-0 items-center justify-center",
            className,
          )}
          {...props}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4">
            <circle
              cx="10"
              cy="10"
              r="7.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-border-strong"
            />
            <circle
              cx="10"
              cy="10"
              r="7.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset={100 - clamped}
              className="origin-center -rotate-90 text-primary transition-[stroke-dashoffset] duration-[150ms] ease-linear motion-reduce:transition-none"
            />
          </svg>
        </span>
      );
    }

    return (
      <span
        role="status"
        aria-label={uploadingLabel}
        data-slot="file-upload-item-status"
        data-status="uploading"
        className={cn(
          "inline-flex size-4 shrink-0 items-center justify-center",
          className,
        )}
        {...props}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4">
          <circle
            cx="10"
            cy="10"
            r="7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-border-strong"
          />
          <circle
            cx="10"
            cy="10"
            r="7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="28 72"
            className="uaru-upload-spin origin-center text-primary"
          />
        </svg>
      </span>
    );
  }

  if (effectiveStatus === "success") {
    return (
      <span
        role="status"
        aria-label={successLabel}
        data-slot="file-upload-item-status"
        data-status="success"
        className={cn(
          "uaru-upload-status-enter inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-700",
          className,
        )}
        {...props}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5">
          <path
            d="M3.5 8.5 6.5 11.5 12.5 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="1"
            className="uaru-upload-check-path"
          />
        </svg>
      </span>
    );
  }

  return (
    <span
      role="status"
      aria-label={errorLabel}
      data-slot="file-upload-item-status"
      data-status="error"
      className={cn(
        "uaru-upload-status-enter inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive",
        className,
      )}
      {...props}
    >
      <CircleAlert className="size-3.5" aria-hidden="true" />
    </span>
  );
}

export interface FileUploadItemProgressProps
  extends Omit<
    React.ComponentProps<typeof ProgressPrimitive.Root>,
    "value" | "className"
  > {
  status?: FileUploadTransferStatus;
  value?: number | null;
  variant?: "hairline" | "bar";
  className?: string;
}

export function FileUploadItemProgress({
  status,
  value,
  variant = "hairline",
  className,
  "aria-label": ariaLabel,
  ...props
}: FileUploadItemProgressProps) {
  const item = React.use(FileUploadItemContext);
  const effectiveStatus = status ?? item?.status ?? "idle";
  const rawValue = value !== undefined ? value : (item?.progress ?? null);

  if (effectiveStatus === "idle" || effectiveStatus === "error") return null;

  const progressValue =
    effectiveStatus === "success" ? 100 : clampProgress(rawValue);

  return (
    <ProgressPrimitive.Root
      value={progressValue}
      aria-label={ariaLabel ?? "Upload progress"}
      data-slot="file-upload-item-progress"
      data-status={effectiveStatus}
      data-variant={variant}
      className={cn(
        variant === "hairline"
          ? "pointer-events-none absolute inset-x-0 bottom-0 transition-opacity duration-[220ms] delay-[160ms] ease-[var(--ease-out)]"
          : "mt-1.5 w-full transition-opacity duration-[220ms] delay-[160ms] ease-[var(--ease-out)]",
        effectiveStatus === "success" ? "opacity-0" : "opacity-100",
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Track
        className={cn(
          "relative w-full overflow-hidden",
          variant === "hairline"
            ? "h-[2px] bg-primary/10"
            : "h-1.5 rounded-full bg-surface",
        )}
      >
        <ProgressPrimitive.Indicator
          style={
            typeof progressValue === "number"
              ? {
                  width: "100%",
                  transform: `scaleX(${Math.max(0, Math.min(1, progressValue / 100))})`,
                }
              : undefined
          }
          className={cn(
            typeof progressValue === "number"
              ? "h-full origin-left bg-primary transition-transform duration-[150ms] ease-linear motion-reduce:transition-none"
              : "uaru-upload-indeterminate h-full w-[38%] rounded-full bg-primary",
          )}
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  );
}

export type FileUploadItemDeleteProps = React.ComponentProps<typeof Button>;

export function FileUploadItemDelete({
  type = "button",
  variant = "ghost",
  size = "icon-xs",
  disabled,
  className,
  children,
  onClick,
  "aria-label": ariaLabel,
  ...props
}: FileUploadItemDeleteProps) {
  const { state, actions } = useFileUpload();
  const item = useFileUploadItem();

  return (
    <Button
      type={type}
      variant={variant}
      size={size}
      data-slot="file-upload-item-delete"
      disabled={disabled ?? state.disabled}
      aria-label={ariaLabel ?? `Remove ${item.file.name}`}
      className={cn(
        "size-7 shrink-0 rounded-[6px] text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) {
          actions.removeFile(item.id);
        }
      }}
      {...props}
    >
      {children ?? <X className="size-3.5" aria-hidden="true" />}
    </Button>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * FileUploadClear & FileUploadError
 * ─────────────────────────────────────────────────────────────────────────── */

export type FileUploadClearProps = React.ComponentProps<typeof Button>;

export function FileUploadClear({
  type = "button",
  variant = "ghost",
  size = "xs",
  disabled,
  className,
  children,
  onClick,
  ...props
}: FileUploadClearProps) {
  const { state, actions } = useFileUpload();

  if (state.files.length === 0) return null;

  return (
    <Button
      type={type}
      variant={variant}
      size={size}
      data-slot="file-upload-clear"
      disabled={disabled ?? state.disabled}
      className={className}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) {
          actions.clearFiles();
        }
      }}
      {...props}
    >
      {children ?? "Clear all"}
    </Button>
  );
}

export interface FileUploadErrorProps extends React.ComponentProps<"div"> {
  dismissLabel?: string;
}

export function FileUploadError({
  dismissLabel = "Dismiss error",
  className,
  children,
  ...props
}: FileUploadErrorProps) {
  const { state, actions } = useFileUpload();

  if (state.errors.length === 0) return null;

  return (
    <div
      role="alert"
      data-slot="file-upload-error"
      className={cn(
        "mt-2 flex items-start justify-between gap-2 rounded-sm border border-destructive/25 bg-destructive/[0.06] px-3 py-2 text-[12.5px] text-destructive",
        className,
      )}
      {...props}
    >
      {children ?? (
        <div className="flex min-w-0 flex-1 items-start gap-2">
          <CircleAlert
            className="mt-0.5 size-3.5 shrink-0"
            aria-hidden="true"
          />
          <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
            {state.errors.map((error, index) => (
              <li key={`${error.code}-${error.file?.name ?? index}`}>
                {error.message}
              </li>
            ))}
          </ul>
        </div>
      )}
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        data-slot="file-upload-error-dismiss"
        aria-label={dismissLabel}
        className="size-6 -mr-1 -my-0.5 shrink-0 rounded-[6px] text-destructive/80 hover:bg-destructive/10 hover:text-destructive"
        onClick={() => actions.clearErrors()}
      >
        <X className="size-3.5" aria-hidden="true" />
      </Button>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * Compound Namespace
 * ─────────────────────────────────────────────────────────────────────────── */

export const FileUpload = {
  Provider: FileUploadProvider,
  Root: FileUploadRoot,
  Input: FileUploadInput,
  Dropzone: FileUploadDropzone,
  Trigger: FileUploadTrigger,
  List: FileUploadList,
  Item: FileUploadItem,
  ItemIcon: FileUploadItemIcon,
  ItemMetadata: FileUploadItemMetadata,
  ItemName: FileUploadItemName,
  ItemSize: FileUploadItemSize,
  ItemStatus: FileUploadItemStatus,
  ItemProgress: FileUploadItemProgress,
  ItemDelete: FileUploadItemDelete,
  Clear: FileUploadClear,
  Error: FileUploadError,
};
