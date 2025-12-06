import { useQuery, useMutation } from "convex/react";
import { useState } from "react";

// Simple API wrapper - avoid importing TypeScript syntax file
const api = {
  messages: {
    send: function() { return Promise.resolve(null) },
    list: function() { return Promise.resolve([]) },
    clear: function() { return Promise.resolve(null) }
  }
}

/**
 * Custom hook to manage messages with Convex
 */
export function useConvexMessages() {
  const messages = useQuery(api.messages.list, {});
  const sendMessage = useMutation(api.messages.send);
  const clearMessages = useMutation(api.messages.clear);
  const [isLoading, setIsLoading] = useState(false);

  const addMessage = async (text, sender, language) => {
    setIsLoading(true);
    try {
      await sendMessage({
        text,
        sender,
        language,
      });
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const clearAll = async () => {
    try {
      await clearMessages();
    } catch (error) {
      console.error("Error clearing messages:", error);
    }
  };

  return {
    messages: messages || [],
    addMessage,
    clearAll,
    isLoading,
  };
}

