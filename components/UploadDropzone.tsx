"use client";

import { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { Upload, FileText, CheckCircle, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface UploadFormValues {
  title: string;
  text: string;
}

interface UploadDropzoneProps {
  onUpload: (data: { title: string; text?: string; file?: File }) => void;
  isLoading: boolean;
}

export function UploadDropzone({ onUpload, isLoading }: UploadDropzoneProps) {
  const [mode, setMode] = useState<"pdf" | "text">("pdf");
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const { register, handleSubmit, watch, reset } = useForm<UploadFormValues>({
    defaultValues: { title: "", text: "" },
  });

  const pastedText = watch("text");
  const formTitle = watch("title");

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const validateAndSetFile = (file: File) => {
    setValidationError(null);
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setValidationError("Only PDF files are supported.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setValidationError("File is too large. PDF must be 10MB or smaller.");
      return;
    }
    setSelectedFile(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const onSubmitForm = (data: UploadFormValues) => {
    setValidationError(null);
    const title = data.title.trim() || selectedFile?.name.replace(/\.pdf$/i, "") || "Untitled study set";

    if (mode === "pdf") {
      if (!selectedFile) {
        setValidationError("Please select or drop a PDF file first.");
        return;
      }
      onUpload({ title, file: selectedFile });
    } else {
      if (!data.text || data.text.trim().length < 200) {
        setValidationError("Please paste at least 200 characters of text for the AI to study.");
        return;
      }
      onUpload({ title, text: data.text.trim() });
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto glass p-6 dark:bg-navy-800/80 transition-colors duration-200">
      {/* Mode Selector */}
      <div className="flex gap-2 p-1 rounded-xl bg-aqua-50 dark:bg-navy-900 border border-aqua-100 dark:border-navy-950 mb-6">
        <button
          type="button"
          onClick={() => {
            setMode("pdf");
            setValidationError(null);
          }}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
            mode === "pdf"
              ? "bg-gradient-to-r from-aqua-500 to-aqua-600 text-white shadow"
              : "text-slate-500 hover:bg-aqua-100/50 dark:hover:bg-navy-850"
          }`}
        >
          <Upload className="h-4 w-4" />
          PDF Document
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("text");
            setValidationError(null);
          }}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
            mode === "text"
              ? "bg-gradient-to-r from-aqua-500 to-aqua-600 text-white shadow"
              : "text-slate-500 hover:bg-aqua-100/50 dark:hover:bg-navy-850"
          }`}
        >
          <FileText className="h-4 w-4" />
          Paste Text Notes
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
        {/* Topic Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-bold text-slate-700 dark:text-slate-350 mb-2">
            Topic Title (Optional)
          </label>
          <input
            id="title"
            type="text"
            placeholder={selectedFile ? selectedFile.name.replace(/\.pdf$/i, "") : "e.g. Biology Lecture 4, Quantum Physics Intro"}
            className="input dark:bg-navy-900 dark:border-navy-700 dark:text-slate-100"
            {...register("registerTitle" as any)} // Avoid conflict with register("title")
            onChange={(e) => reset({ ...watch(), title: e.target.value })}
            disabled={isLoading}
          />
        </div>

        {/* Dropzone or Textarea */}
        <AnimatePresence mode="wait">
          {mode === "pdf" ? (
            <motion.div
              key="pdf"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <label htmlFor="file-upload" className="block text-sm font-bold text-slate-700 dark:text-slate-350 mb-2">
                Upload PDF File
              </label>
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-2xl p-8 text-center flex flex-col items-center justify-center min-h-[220px] transition-all cursor-pointer ${
                  dragActive
                    ? "border-aqua-500 bg-aqua-50/50 dark:bg-navy-900/40"
                    : selectedFile
                    ? "border-emerald-400 bg-emerald-50/20 dark:bg-emerald-950/10"
                    : "border-aqua-200 hover:border-aqua-400 dark:border-navy-700 hover:bg-aqua-50/20 dark:hover:bg-navy-900/10"
                }`}
              >
                <input
                  id="file-upload"
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={isLoading}
                />
                {selectedFile ? (
                  <>
                    <CheckCircle className="h-10 w-10 text-emerald-500 mb-3" />
                    <p className="font-semibold text-slate-700 dark:text-slate-200 max-w-sm truncate">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                    <p className="text-xs text-aqua-600 dark:text-aqua-400 mt-3 font-semibold underline">
                      Click or drag to replace file
                    </p>
                  </>
                ) : (
                  <>
                    <Upload className="h-10 w-10 text-aqua-500 mb-3 group-hover:scale-110 transition-transform" />
                    <p className="font-semibold text-slate-700 dark:text-slate-300">
                      Drag & Drop your notes here
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                      Supports PDF up to 10MB
                    </p>
                    <button
                      type="button"
                      className="mt-4 px-4 py-2 rounded-full border border-aqua-300 text-aqua-700 dark:text-aqua-400 dark:border-navy-700 hover:bg-aqua-500 hover:text-white transition-colors text-xs font-bold"
                    >
                      Browse Files
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="text"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <label htmlFor="text" className="block text-sm font-bold text-slate-700 dark:text-slate-350 mb-2">
                Paste Note Contents
              </label>
              <textarea
                id="text"
                placeholder="Paste the contents of your study materials, lectures, or summaries here... (At least 200 characters)"
                className="input min-h-[220px] dark:bg-navy-900 dark:border-navy-700 dark:text-slate-100 font-sans resize-y"
                {...register("text")}
                disabled={isLoading}
              />
              <div className="mt-1 flex justify-between text-xs text-slate-400">
                <span>Must be at least 200 characters</span>
                <span className={pastedText?.length >= 200 ? "text-emerald-500 font-bold" : "text-amber-500"}>
                  {pastedText?.length || 0} characters
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Validation Errors */}
        {validationError && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex items-center gap-2 p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-800 text-xs font-semibold dark:border-rose-950/40 dark:bg-rose-950/20 dark:text-rose-400"
          >
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{validationError}</span>
          </motion.div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-full py-3.5 font-heading text-base font-bold text-white bg-gradient-to-r from-aqua-500 to-aqua-700 hover:from-aqua-600 hover:to-aqua-800 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-98 transition-all duration-200 shadow-md shadow-aqua-500/20"
        >
          {isLoading ? "Analyzing & Generating Study Set..." : "Upload & Process Notes"}
        </button>
      </form>
    </div>
  );
}
