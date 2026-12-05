"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Download, History, Redo, Undo, Upload, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { useEditorStore } from "@/store/useEditorState";

export function Navbar() {
  const {
    undo,
    redo,
    currentIndex,
    history,
    toggleHistory,
    isHistoryOpen,
    image,
    isGenerating,
  } = useEditorStore();

  // Download Selected Image.
  function handleExport() {
    // Image missing ya AI processing mein hai to stop karo
    if (!image || isGenerating) {
      return;
    }

    // Data URL se MIME type extract karo
    const match = image.match(/^data:([^;]+);/);

    // Agar match nahi mila to stop karo
    if (!match) return;

    // MIME type nikalo (image/png, image/jpeg, etc.)
    const mimeType = match[1];

    // MIME type se file extension nikalo
    const extension = mimeType.split("/")[1];

    // Selected version ke according filename banao
    const fileName = `drawGenie_${currentIndex + 1}.${extension}`;

    // Temporary anchor element create karo
    const link = document.createElement("a");

    // Image aur download filename assign karo
    link.href = image;
    link.download = fileName;

    // Anchor element ko DOM mein add karo
    document.body.appendChild(link);

    // Programmatically download trigger karo
    link.click();

    // Temporary anchor element DOM se remove karo
    link.remove();
  }

  return (
    <header className="h-16 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between px-4 shrink-0 z-50">
      {/* Left: Branding */}
      <div className="flex items-center gap-4">
        <Link
          className="flex items-center gap-2 font-bold text-xl hover:opacity-90 transition-opacity"
          href="/"
        >
          <div className="relative h-11 w-11 overflow-hidden rounded-xl flex items-center justify-center">
            <Image
              src="/logo.png"
              alt="Coder's Banana Logo"
              fill
              className="object-cover p-1"
              priority
            />
          </div>
          <span className="text-zinc-100 hidden md:block tracking-tight">
            {`Coder's`}
            <span className="text-yellow-500">Banana</span>
          </span>
        </Link>
      </div>

      {/* Right: Actions Toolbar */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* 1. Undo / Redo Group */}
        <div className="flex items-center bg-zinc-900 rounded-md p-1 border border-zinc-800">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
            onClick={() => undo()}
            disabled={currentIndex <= 0}
          >
            <Undo size={15} />
          </Button>

          <div className="h-4 w-px bg-zinc-700 mx-1"></div>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
            onClick={() => redo()}
            disabled={currentIndex >= history.length - 1}
          >
            <Redo size={15} />
          </Button>
        </div>

        {/* Separator 1 */}
        <div className="h-6 w-px bg-zinc-700 mx-1 md:mx-2"></div>

        {/* 2. File Operations Group */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-9 bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white hover:border-zinc-700 px-2.5 md:px-4"
          >
            <Upload size={14} className="md:mr-2" />
            <span className="hidden md:inline">Upload</span>
          </Button>

          <Button
            variant="default"
            size="sm"
            className="h-9 bg-yellow-500 text-zinc-950 hover:bg-yellow-400 font-bold px-2.5 md:px-4"
            type="button"
            onClick={handleExport}
            disabled={!image || isGenerating}
          >
            <span className="hidden md:inline">Export</span>
            <Download size={14} className="md:ml-2" />
          </Button>
        </div>

        {/* 3. History Toggle & Separator (Hidden on Mobile) */}
        <div className="hidden md:flex items-center gap-3">
          <div className="h-6 w-px bg-zinc-700 mx-2"></div>

          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-9 w-9 transition-all duration-200 bg-zinc-800 text-zinc-100 border border-zinc-700",
            )}
            title="Open History"
            onClick={toggleHistory}
          >
            {isHistoryOpen ? <X /> : <History size={18} />}
          </Button>
        </div>
      </div>
    </header>
  );
}
