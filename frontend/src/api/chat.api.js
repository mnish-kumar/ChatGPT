import api from "../api/axios";

const getErrorMessage = (error, fallback) => {
  const data = error?.response?.data;
  const backendMessage =
    typeof data === "string"
      ? data.trim()
      : [
          data?.message,
          data?.error?.message,
          data?.error,
          data?.errors?.[0]?.msg,
        ].find((message) => typeof message === "string" && message.trim());

  if (
    backendMessage &&
    !/<(?:!doctype|html|head|body|pre)\b/i.test(backendMessage)
  ) {
    return backendMessage;
  }

  return error?.response ? fallback : error?.message || fallback;
};

// Create Chats
export const createChat = async ({ title }) => {
  try {
    const response = await api.post("/api/v1/chat", { title });
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to create chat"), {
      cause: error,
    });
  }
};

// Get User Chats
export const getUserChats = async () => {
    try {
        const response = await api.get("/api/v1/chat");
        return response.data.chats;
    }catch (error) {
        throw new Error(getErrorMessage(error, "Failed to fetch chats"), {
          cause: error,
        });
    }
}

// Get Chat Messages
export const getChatMessages = async (chatId, page = 1, limit = 20) => {
    try {
        const response = await api.get(`/api/v1/chat/${chatId}/messages`, {
            params: { page, limit }
        });
        return response.data;
    }catch (error) {
        throw new Error(getErrorMessage(error, "Failed to fetch messages"), {
          cause: error,
        });
    }
}

// Delete Chat
export const deleteChat = async (chatId) => {
    try {
        await api.delete(`/api/v1/chat/deleteChat/chatID/${chatId}`);
    }catch (error) {
        throw new Error(getErrorMessage(error, "Failed to delete chat"), {
          cause: error,
        });
    }
}
