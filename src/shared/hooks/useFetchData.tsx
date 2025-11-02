import { useQuery } from "@tanstack/react-query";
import { useAxios } from "@/shared/hooks/useAxios";

interface FetchDataOptions {
  params?: Record<string, any>;
  queryKey?: any;
  enabled?: boolean;
  staleTime?: number;
  refetchOnWindowFocus?: boolean;
  refetchInterval?: number;
  retry?: boolean | number;
  select?: (data: any) => any;
  [key: string]: any;
}

export function useFetchData(endpoint: string, options: FetchDataOptions = {}) {
  const axios = useAxios();

  const {
    params = {},
    queryKey,
    enabled = true,
    staleTime = 5 * 60 * 1000,
    refetchOnWindowFocus,
    refetchInterval,
    retry,
    select,
    ...otherOptions
  } = options;

  const generatedKey = queryKey || [endpoint, params];

  const { data, error, isLoading, isFetching, refetch } = useQuery({
    queryKey: Array.isArray(generatedKey) ? generatedKey : [generatedKey],

    queryFn: async () => {
      const response = await axios.get(endpoint, { params });
      return response.data;
    },

    enabled,
    staleTime,
    refetchOnWindowFocus,
    refetchInterval,
    retry,
    select,
    ...otherOptions,
  });

  return { data, error, isLoading, isFetching, refetch };
}
