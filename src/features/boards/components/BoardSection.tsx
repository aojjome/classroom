import { listBoards } from "../services/boardService";
import { BoardCreateForm } from "./BoardCreateForm";
import { BoardList } from "./BoardList";

interface BoardSectionProps {
  canManage: boolean;
}

export async function BoardSection({ canManage }: BoardSectionProps) {
  const boards = await listBoards();

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">학급 보드</h2>
        <span className="text-sm text-zinc-500">총 {boards.length}개</span>
      </div>

      {canManage && <BoardCreateForm />}

      <BoardList boards={boards} canDelete={canManage} />
    </section>
  );
}
