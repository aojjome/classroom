"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createBoard, deleteBoard } from "../services/boardService";

export type ActionResult =
  | { ok: true }
  | { ok: false; error: string };

export async function createBoardAction(
  formData: FormData,
): Promise<ActionResult> {
  const title = (formData.get("title") as string | null)?.trim() ?? "";
  const description =
    (formData.get("description") as string | null)?.trim() ?? "";

  if (!title) {
    return { ok: false, error: "제목을 입력해주세요." };
  }

  try {
    await createBoard({
      title,
      description: description || undefined,
    });
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "보드 생성에 실패했습니다.",
    };
  }

  revalidatePath("/");
  redirect("/");
}

export async function deleteBoardAction(
  formData: FormData,
): Promise<ActionResult> {
  const id = (formData.get("id") as string | null) ?? "";

  if (!id) {
    return { ok: false, error: "잘못된 요청입니다." };
  }

  try {
    await deleteBoard(id);
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "보드 삭제에 실패했습니다.",
    };
  }

  revalidatePath("/");
  return { ok: true };
}
