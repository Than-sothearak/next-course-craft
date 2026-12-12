/** @vitest-environment jsdom */
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { StandardLessonEditor } from "@/app/courses/[courseId]/edit/standard-mode/_components/standard-lesson-editor";
import { blockSchema } from "@/lib/schemas/block";

describe("Standard block settings placement", () => {
  let root: Root;
  let container: HTMLDivElement;

  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    container = document.createElement("div");
    document.body.append(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
  });

  it.each([
    { type: "heading", width: "small", blockPadding: 120, headingPadding: "large", data: { text: "Heading", level: 2 } },
    { type: "richText", width: "medium", blockPadding: 60, data: { html: "<p>Text</p>" } },
    { type: "statement", width: "full", blockPadding: 20, data: { style: "key", title: "Key idea", body: "Remember this." } },
    { type: "image", width: "full", blockPadding: 0, data: { src: "https://example.com/cover.jpg", alt: "Cover", layout: "cover" } },
  ])("aligns $type settings with the outer block toolbar regardless of content padding", async (input) => {
    const block = blockSchema.parse({ ...input, id: "block", version: 1, widthCustom: true });
    await act(async () => root.render(<StandardLessonEditor
      lesson={{ id: "lesson", sectionId: "section", title: "Lesson", order: 0, lessonType: "content", quizQuestions: [], blocks: [block] }}
      courseId="course"
      sections={[]}
      lessons={[]}
      saveState="saved"
      hasUnsavedChanges={false}
      saveMessage=""
      onRetrySave={() => {}}
      onTitleChange={() => {}}
      onTitleValidityChange={() => {}}
      onReorderBlocks={() => {}}
      onAddBlock={() => {}}
      onMoveBlock={() => {}}
      onDuplicateBlock={() => {}}
      onAddGeneratedImage={() => {}}
      onDeleteBlock={() => {}}
      onChangeBlock={() => {}}
      onReplaceTemplate={() => {}}
    />));

    const surface = container.querySelector('[data-editor-block-id="block"]')!;
    const contentTrigger = surface.querySelector<HTMLButtonElement>('[aria-label="Open content settings"]')!;
    const formatToolbar = surface.querySelector('[aria-label="Format block"]')!.parentElement!;

    // Both controls use the outer block as their CSS containing block.
    expect(contentTrigger.parentElement!.closest(".relative")).toBe(surface);
    expect(formatToolbar.parentElement!.closest(".relative")).toBe(surface);
    expect(contentTrigger.classList.contains("top-3")).toBe(true);
    expect(formatToolbar.classList.contains("top-3")).toBe(true);
    expect(contentTrigger.classList.contains("left-4")).toBe(true);
    expect(formatToolbar.classList.contains("right-4")).toBe(true);

    act(() => contentTrigger.click());
    expect(document.querySelector('[role="dialog"][aria-label="Content settings"]')).not.toBeNull();
    expect(contentTrigger.getAttribute("aria-expanded")).toBe("true");
  });
});
