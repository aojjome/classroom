import type { BoardSummary } from "../types";
import { DeleteBoardButton } from "./DeleteBoardButton";

interface BoardCardProps {
  board: BoardSummary;
  canDelete: boolean;
}

export function BoardCard({ board, canDelete }: BoardCardProps) {
  return (
    <article className="flex flex-col gap-2 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          {board.title}
        </h3>
        {canDelete && <DeleteBoardButton id={board.id} />}
      </div>
      {board.description && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {board.description}
        </p>
      )}
      <div className="mt-2 flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-500">
        <span>게시글 {board.postCount}개</span>
        <span>·</span>
        <time dateTime={board.createdAt.toISOString()}>
          {board.createdAt.toLocaleDateString("ko-KR")}
        </time>
      </div>
    </article>
  );
}
