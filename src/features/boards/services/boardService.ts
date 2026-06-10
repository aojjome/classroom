import { prisma } from "@/lib/prisma";
import type { BoardSummary, CreateBoardInput } from "../types";

const DEFAULT_CLASSROOM_NAME = "기본 학급";

async function ensureDefaultClassroom(): Promise<string> {
  const existing = await prisma.classroom.findFirst({
    orderBy: { createdAt: "asc" },
  });
  if (existing) return existing.id;

  const year = new Date().getFullYear();
  const created = await prisma.classroom.create({
    data: {
      name: DEFAULT_CLASSROOM_NAME,
      grade: 1,
      year,
    },
  });
  return created.id;
}

export async function listBoards(): Promise<BoardSummary[]> {
  try {
    const boards = await prisma.board.findMany({
      include: { _count: { select: { posts: true } } },
      orderBy: { createdAt: "desc" },
    });

    return boards.map((b) => ({
      id: b.id,
      title: b.title,
      description: b.description,
      classroomId: b.classroomId,
      createdAt: b.createdAt,
      postCount: b._count.posts,
    }));
  } catch (e) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[boardService.listBoards]", e);
    }
    return [];
  }
}

export async function getBoard(id: string) {
  return prisma.board.findUnique({
    where: { id },
    include: { posts: true, classroom: true },
  });
}

export async function createBoard(
  input: Omit<CreateBoardInput, "classroomId">,
): Promise<BoardSummary> {
  const classroomId = await ensureDefaultClassroom();

  const board = await prisma.board.create({
    data: {
      title: input.title,
      description: input.description ?? null,
      classroomId,
    },
  });

  return {
    id: board.id,
    title: board.title,
    description: board.description,
    classroomId: board.classroomId,
    createdAt: board.createdAt,
    postCount: 0,
  };
}

export async function deleteBoard(id: string): Promise<void> {
  await prisma.board.delete({ where: { id } });
}
