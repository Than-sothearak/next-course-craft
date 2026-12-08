"use client";

import type { FormEvent } from "react";
import { BookOpenText, Presentation, X } from "lucide-react";
import type { DashboardData } from "@/lib/dashboard/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Radio } from "@/components/ui/radio";
import { Select } from "@/components/ui/select";
import { ModalOverlay, ModalPanel, ModalPresence } from "@/components/ui/modal-presence";

type Props = {
  openFolder: boolean;
  openCourse: boolean;
  generateCourseAfterCreate: boolean;
  data: DashboardData;
  busy: boolean;
  onCloseFolder: () => void;
  onCloseCourse: () => void;
  onSubmit: (
    event: FormEvent<HTMLFormElement>,
    url: string,
    method: string,
  ) => Promise<void>;
};

export function DashboardDialogs({
  openFolder,
  openCourse,
  generateCourseAfterCreate,
  data,
  busy,
  onCloseFolder,
  onCloseCourse,
  onSubmit,
}: Props) {
  return (
    <>
      <ModalPresence>{openFolder && (
        <ModalOverlay
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/35 p-4 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onCloseFolder();
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") onCloseFolder();
          }}
        >
          <ModalPanel
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-folder-title"
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-indigo-700">
                  Workspace organization
                </p>
                <h2
                  id="new-folder-title"
                  className="mt-1 text-xl font-semibold tracking-tight"
                >
                  Create a folder
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Keep related courses together.
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onCloseFolder}
                aria-label="Close dialog"
              >
                <X size={18} />
              </Button>
            </div>
            <form
              onSubmit={(event) => onSubmit(event, "/api/folders", "POST")}
              className="space-y-4"
            >
              <label className="block text-sm font-medium text-slate-700">
                Folder name
                <Input
                  required
                  name="name"
                  maxLength={120}
                  autoFocus
                  placeholder="e.g. Product training"
                  className="mt-1.5 font-normal"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Create inside
                <Select
                  name="parentId"
                  defaultValue={data.currentFolder?.id ?? ""}
                  className="mt-1.5 font-normal"
                >
                  <option value="">All courses</option>
                  {data.folderOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </label>
              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <Button variant="outline" onClick={onCloseFolder}>
                  Cancel
                </Button>
                <Button type="submit" disabled={busy}>
                  Create folder
                </Button>
              </div>
            </form>
          </ModalPanel>
        </ModalOverlay>
      )}</ModalPresence>
      <ModalPresence>{openCourse && (
        <ModalOverlay
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/35 p-4 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onCloseCourse();
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") onCloseCourse();
          }}
        >
          <ModalPanel
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-course-title"
            className="max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-indigo-700">
                  {generateCourseAfterCreate
                    ? "AI course creation"
                    : "New learning experience"}
                </p>
                <h2
                  id="new-course-title"
                  className="mt-1 text-xl font-semibold tracking-tight"
                >
                  {generateCourseAfterCreate
                    ? "Generate a course"
                    : "Create a course"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {generateCourseAfterCreate
                    ? "Set up your course, then continue to the AI generation popup."
                    : "Choose a layout, then add content with the lesson editor."}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onCloseCourse}
                aria-label="Close dialog"
              >
                <X size={18} />
              </Button>
            </div>
            <form
              onSubmit={(event) => onSubmit(event, "/api/courses", "POST")}
              className="space-y-4"
            >
              <label className="block text-sm font-medium text-slate-700">
                Course title
                <Input
                  required
                  name="title"
                  maxLength={160}
                  autoFocus
                  placeholder="e.g. Welcome to the team"
                  className="mt-1.5 font-normal"
                />
              </label>
              {generateCourseAfterCreate ? (
                <input type="hidden" name="courseLayout" value="standard" />
              ) : (
                <fieldset>
                  <legend className="mb-2 text-sm font-medium text-slate-700">Course template</legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label className="group flex min-h-40 cursor-pointer flex-col rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-indigo-300 hover:shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50/70 has-[:checked]:shadow-sm">
                      <span className="flex items-start justify-between gap-3">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-600 transition-colors group-has-[:checked]:bg-indigo-600 group-has-[:checked]:text-white">
                          <BookOpenText size={21} aria-hidden="true" />
                        </span>
                        <Radio name="courseLayout" value="standard" defaultChecked aria-label="Standard course" />
                      </span>
                      <span className="mt-5 block text-sm font-semibold leading-tight text-slate-900">Standard course</span>
                      <span className="mt-1 block text-xs leading-5 text-slate-500">Scrollable lessons with interactive blocks.</span>
                    </label>
                    <label className="group relative flex min-h-40 cursor-pointer flex-col overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-4 transition-all hover:border-violet-300 hover:shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 has-[:checked]:border-indigo-500 has-[:checked]:from-indigo-50 has-[:checked]:to-violet-50 has-[:checked]:shadow-sm">
                      <span className="flex items-start justify-between gap-3">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-700 transition-colors group-has-[:checked]:bg-indigo-600 group-has-[:checked]:text-white">
                          <Presentation size={21} aria-hidden="true" />
                        </span>
                        <span className="flex items-center gap-2">
                          <Badge variant="secondary" className="bg-violet-100 text-violet-800">Beta</Badge>
                          <Radio name="courseLayout" value="slides" aria-label="Slide interactive presentation (Beta)" />
                        </span>
                      </span>
                      <span className="mt-5 block text-sm font-semibold leading-tight text-slate-900">Slide interactive presentation</span>
                      <span className="mt-1 block text-xs leading-5 text-slate-600">Build 16:9 slides with interactive blocks and navigation.</span>
                    </label>
                  </div>
                </fieldset>
              )}
              <label className="block text-sm font-medium text-slate-700">
                Save in
                <Select
                  name="folderId"
                  defaultValue={data.currentFolder?.id ?? ""}
                  className="mt-1.5 font-normal"
                >
                  <option value="">All courses</option>
                  {data.folderOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </label>
              <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-500">
                After creating the course, choose or upload its image from the course card menu.
              </p>
              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <Button variant="outline" onClick={onCloseCourse}>
                  Cancel
                </Button>
                <Button type="submit" disabled={busy}>
                  {generateCourseAfterCreate
                    ? "Continue to generator"
                    : "Create course"}
                </Button>
              </div>
            </form>
          </ModalPanel>
        </ModalOverlay>
      )}</ModalPresence>
    </>
  );
}
