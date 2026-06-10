"use client";

import { useBoardForm } from "../hooks/useBoardForm";

export function BoardCreateForm() {
  const form = useBoardForm();

  return (
    <form
      action={form.submit}
      className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
    >
      <h2 className="text-lg font-semibold">새 보드 만들기</h2>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">제목</span>
        <input
          name="title"
          type="text"
          required
          value={form.title}
          onChange={(e) => form.setTitle(e.target.value)}
          placeholder="예: 3학년 2반 공지사항"
          className="rounded border border-zinc-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">설명 (선택)</span>
        <textarea
          name="description"
          rows={2}
          value={form.description}
          onChange={(e) => form.setDescription(e.target.value)}
          placeholder="보드에 대한 간단한 설명"
          className="rounded border border-zinc-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800"
        />
      </label>

      {form.error && (
        <p className="text-sm text-red-600 dark:text-red-400">{form.error}</p>
      )}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={form.isPending || !form.title.trim()}
          className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {form.isPending ? "생성 중..." : "보드 생성"}
        </button>
        <button
          type="button"
          onClick={form.reset}
          disabled={form.isPending}
          className="rounded border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          초기화
        </button>
      </div>
    </form>
  );
}
