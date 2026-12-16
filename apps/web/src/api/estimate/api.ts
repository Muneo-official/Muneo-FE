import { removeHistoryCache } from '@/lib/historyCache';
import { client } from '../client';
import {
  type EstimateGenerateRequest,
  type EstimateGenerateResponse,
  type EstimateSaveRequest,
  type EstimateSaveResponse,
} from './types';
import { verifiedEstimateResult } from './verifiedResult';

export const generateEstimate = (
  payload: EstimateGenerateRequest,
  signal?: AbortSignal
): Promise<EstimateGenerateResponse> =>
  client
    .post('api/v1/estimates/generate', { json: payload, signal, timeout: 180000 })
    .json<EstimateGenerateResponse>()
    .then((result) => verifiedEstimateResult(payload, result));

export const saveEstimate = (payload: EstimateSaveRequest, userId: number): Promise<EstimateSaveResponse> =>
  client
    .post('api/v1/estimates/save', {
      json: { ...payload, result: verifiedEstimateResult(payload.input, payload.result) },
      headers: { 'x-user-id': String(userId) },
    })
    .json<EstimateSaveResponse>();

export const deleteEstimate = (id: string, userId: number): Promise<void> =>
  client.delete(`api/v1/estimates/${id}`, { headers: { 'x-user-id': String(userId) } }).then(async () => {
    await removeHistoryCache(userId, id);
  });
