import {
	useMutation,
	useQuery,
	useQueryClient,
	type UseQueryResult,
	type UseMutationResult,
} from "@tanstack/react-query";
import { api, type ApiResponse } from "../lib/axios";

interface RecordQueries<T, Input> {
	useList(): UseQueryResult<Array<T>, Error>;
	useDetail(id: number | undefined): UseQueryResult<T, Error>;
	useSave(
		id: number | undefined
	): UseMutationResult<T | undefined, Error, Input>;
	useDelete(): UseMutationResult<void, Error, number>;
}

export function recordQueries<T extends { id: number }, Input>(
	resource: "clients" | "contracts"
): RecordQueries<T, Input> {
	const path = `/${resource}`;
	const listKey = [resource, "list"] as const;
	const detailKey = (id: number) => [resource, "detail", id] as const;

	return {
		useList(): UseQueryResult<Array<T>, Error> {
			return useQuery({
				queryKey: listKey,
				queryFn: async ({ signal }) =>
					(await api.get<ApiResponse<Array<T>>>(path, { signal })).data.data,
			});
		},
		useDetail(id: number | undefined): UseQueryResult<T, Error> {
			const valid =
				id !== undefined &&
				Number.isSafeInteger(id) &&
				id > 0 &&
				id <= 2_147_483_647;
			return useQuery({
				enabled: valid,
				queryKey: detailKey(id ?? 0),
				queryFn: async ({ signal }) =>
					(await api.get<ApiResponse<T>>(`${path}/${id}`, { signal })).data
						.data,
			});
		},
		useSave(
			id: number | undefined
		): UseMutationResult<T | undefined, Error, Input> {
			const cache = useQueryClient();
			return useMutation({
				mutationFn: async (input: Input) => {
					if (id !== undefined) {
						await api.patch(`${path}/${id}`, input);
						return undefined;
					}
					return (await api.post<ApiResponse<T>>(path, input)).data.data;
				},
				onSuccess: async (created) => {
					if (created) cache.setQueryData(detailKey(created.id), created);
					await Promise.all([
						cache.invalidateQueries({ queryKey: listKey }),
						...(id === undefined
							? []
							: [cache.invalidateQueries({ queryKey: detailKey(id) })]),
						...(resource === "clients"
							? [cache.invalidateQueries({ queryKey: ["contracts"] })]
							: []),
					]);
				},
			});
		},
		useDelete(): UseMutationResult<void, Error, number> {
			const cache = useQueryClient();
			return useMutation({
				mutationFn: async (id: number) => {
					await api.delete(`${path}/${id}`);
				},
				onSuccess: async (_, id) => {
					cache.removeQueries({ queryKey: detailKey(id) });
					await cache.invalidateQueries({ queryKey: listKey });
				},
			});
		},
	};
}
