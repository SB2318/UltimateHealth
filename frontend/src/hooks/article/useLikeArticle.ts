import {useRef} from 'react';
import axios from 'axios';
import {useMutation, UseMutationResult} from '@tanstack/react-query';
import {useAppSelector} from '../../store/hooks';
import { LIKE_ARTICLE } from '@/src/lib/api/APIUtils';
import { ArticleData } from '@/src/schemas/type';
type AxiosError = any;

export const useLikeArticle = (
  articleId: number,
): UseMutationResult<
  {
    article: ArticleData;
    likeStatus: boolean;
  },
  AxiosError, void> => {
  const isGuest = useAppSelector((state: any) => state.user.isGuest);
  const abortControllerRef = useRef<AbortController | null>(null);

  return useMutation({
    mutationKey: ['update-like-status', articleId],

    mutationFn: async () => {
      if (isGuest) {
        return Promise.reject(new Error('Guest cannot like articles'));
      }
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const res = await axios.post(
        LIKE_ARTICLE,
        {
          article_id: articleId,
        },
        {
          signal: controller.signal,
        },
      );

      return res.data.data as {
        article: ArticleData;
        likeStatus: boolean;
      };
    },
  });
};
