"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createBoardAction } from "../actions/boardActions";

export function useBoardForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const reset = () => {
    setTitle("");
    setDescription("");
    setError(null);
  };

  const submit = (formData: FormData) => {
    setError(null);
    startTransition(async () => {
      const result = await createBoardAction(formData);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      reset();
      router.refresh();
    });
  };

  return {
    title,
    description,
    error,
    isPending,
    setTitle,
    setDescription,
    setError,
    submit,
    reset,
  };
}
