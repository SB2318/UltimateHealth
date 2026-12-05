import { useRef } from "react";
import { useMutation, UseMutationResult } from "@tanstack/react-query";
import axios from "axios";
import { FOLLOW_USER } from "../../lib/api/APIUtils";
type AxiosError = any;


export const useUpdateFollowStatus = (): UseMutationResult<
 boolean,
 AxiosError,
 string
>=>{
    const abortControllerRef = useRef<AbortController | null>(null);

    return useMutation({
    mutationKey: ['update-follow-status'],

    mutationFn: async (userid: string) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const res = await axios.post(
        FOLLOW_USER,
        {
          followUserId: userid,
        },
        {
          signal: controller.signal,
        },
      );

      console.log("followStatus", res.data);
      return res.data.followStatus as boolean;
    },
  });

}

export const useUpdateFollowStatusByArticle = (): UseMutationResult<
 boolean,
 AxiosError,
 string
>=>{
    const abortControllerRef = useRef<AbortController | null>(null);

    return useMutation({
    mutationKey: ['update-follow-status'],

    mutationFn: async (articleId: string) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const res = await axios.post(
        FOLLOW_USER,
        {
          articleId: articleId,
        },
        {
          signal: controller.signal,
        },
      );
      console.log("followStatus", res.data);
      return res.data.data.followStatus as boolean;
    },
  });

}