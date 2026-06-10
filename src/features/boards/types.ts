export interface BoardSummary {
  id: string;
  title: string;
  description: string | null;
  classroomId: string;
  createdAt: Date;
  postCount: number;
}

export interface CreateBoardInput {
  title: string;
  description?: string;
  classroomId: string;
}

export type BoardFormState = {
  title: string;
  description: string;
};
