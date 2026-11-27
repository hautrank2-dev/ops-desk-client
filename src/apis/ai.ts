import { httpClient } from "@/lib/httpClient";
import { AiConversationModel, AiConversationSummaryModel, TableResponse } from "@/types";

export type AiListConversationsParams = {
  page?: number;
  pageSize?: number;
};
export type AiListConversationsResponse = TableResponse<AiConversationSummaryModel>;

export type AiGetConversationResponse = AiConversationModel;

export type AiChatParams = {
  conversationId?: string;
  message: string;
  context?: { route?: string; ticketId?: string };
  signal?: AbortSignal;
};
// Raw SSE body: "event: X\ndata: {...}\n\n" blocks — the caller reads and parses it.
export type AiChatResponse = ReadableStream<Uint8Array>;

export const aiApi = {
  // GET /ai/conversations
  listConversations: async (params?: AiListConversationsParams) => {
    const { data } = await httpClient.get<AiListConversationsResponse>("/ai/conversations", { params });
    return data;
  },

  // GET /ai/conversations/:id
  getConversation: async (id: string) => {
    const { data } = await httpClient.get<AiGetConversationResponse>(`/ai/conversations/${id}`);
    return data;
  },

  // DELETE /ai/conversations/:id
  deleteConversation: async (id: string) => {
    await httpClient.delete(`/ai/conversations/${id}`);
  },

  // POST /agent/chat — SSE over POST (EventSource can't send a body). The fetch
  // adapter is what lets axios hand back the response as a stream.
  // Answered by the self-hosted model; same request and events as /ai/chat.
  chat: async ({ signal, ...body }: AiChatParams) => {
    const { data } = await httpClient.post<AiChatResponse>("/agent/chat", body, {
      adapter: "fetch",
      responseType: "stream",
      signal,
    });
    return data;
  },
};
