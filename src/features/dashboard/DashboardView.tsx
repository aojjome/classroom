import { BoardSection } from "@/features/boards/components/BoardSection";

const CURRENT_ROLE = "TEACHER";

export async function DashboardView() {
  const canManage = CURRENT_ROLE === "TEACHER" || CURRENT_ROLE === "ADMIN";

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-semibold tracking-tight">학급보드</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          학급 운영을 위한 보드를 만들고 관리하세요.
        </p>
      </header>

      <BoardSection canManage={canManage} />
    </div>
  );
}
