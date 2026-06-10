import type { BoardSummary } from "../types";
import { BoardCard } from "./BoardCard";

interface BoardListProps {
  boards: BoardSummary[];
  canDelete: boolean;
}

export function BoardList({ boards, canDelete }: BoardListProps) {
  if (boards.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:border-zinc-700">
        아직 보드가 없습니다. 새 보드를 만들어보세요.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
      {boards.map((board) => (
        <BoardCard key={board.id} board={board} canDelete={canDelete} />
      ))}
    </div>
  );
}
