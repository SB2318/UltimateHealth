import { GET_IMPROVEMENT_CONTENT } from '@/src/lib/api/APIUtils';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useAppSelector } from '../../store/hooks';

interface Props {
  recordId?: string;
  articleRecordId?: string;
}

export const useGetImprovementContent = ({
  recordId,
  articleRecordId,
}: Props) => {
  const isGuest = useAppSelector((state: any) => state.user.isGuest);

  return useQuery({
    queryKey: ['get-improvement-content', recordId, articleRecordId],
    queryFn: async () => {
      const params = new URLSearchParams({ articleRecordId: articleRecordId ?? '' });
      if (recordId) {
        params.append('recordid', recordId);
      }
      const url = `${GET_IMPROVEMENT_CONTENT}?${params.toString()}`;

      const response = await axios.get(url);

      return response.data.htmlContent as string;
    },
    enabled: !!articleRecordId && !isGuest,
  });
};