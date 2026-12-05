import { useRef } from "react";
import { SAVE_ARTICLE } from "@/src/lib/api/APIUtils";
import { useMutation, UseMutationResult } from "@tanstack/react-query";
import axios from "axios";
type AxiosError = any;


export const useSaveArticle = (articleId: number): UseMutationResult<
 any,
 AxiosError, void>=>{
    const abortControllerRef = useRef<AbortController | null>(null);

    return useMutation({
    mutationKey: [`update-save-article`, articleId],
    mutationFn: async () => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const res = await axios.post(
        SAVE_ARTICLE,
        {
          article_id: articleId,
        },
        {
          signal: controller.signal,
        },
      );

      return res.data as any;
    },

  });
}