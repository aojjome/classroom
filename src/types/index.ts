export type Role = "TEACHER" | "STUDENT" | "PARENT" | "ADMIN";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export interface Classroom {
  id: string;
  name: string;
  grade: number;
  year: number;
}

export interface Board {
  id: string;
  title: string;
  description?: string;
  classroomId: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  authorId: string;
  boardId: string;
  createdAt: Date;
}
