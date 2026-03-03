// Chat.jsx
import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import { ChatBox, ChatInbox, Navbar } from "../components";
import { motion } from "framer-motion";

const Chat = () => {
  const [cookies] = useCookies(["userId", "token"]);
  const [user, setUser] = useState(null);
  const [clickedUser, setClickedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [textArea, setTextArea] = useState("");

  // fetch current user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get("http://localhost:3000/user", {
          headers: { Authorization: `Bearer ${cookies.token}` },
          params: { userId: cookies.userId },
        });
        setUser(data);
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };
    fetchUser();
  }, [cookies.userId, cookies.token]);

  // fetch messages for active conversation
  const fetchMessages = useCallback(async () => {
    if (!clickedUser) return;
    try {
      const response = await axios.get("http://localhost:3000/messages", {
        headers: { Authorization: `Bearer ${cookies.token}` },
        params: { userId: user?.userId, correspondingUserId: clickedUser?.userId },
      });
      setMessages(response.data);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  }, [user, clickedUser, cookies.token]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const handleSelectUser = (selectedUser) => {
    setClickedUser(selectedUser);
    fetchMessages();
  };

  // send a message
  const addMessage = async () => {
    const message = {
      from_id: user?.userId,
      to_id: clickedUser?.userId,
      message: textArea,
      timestamp: new Date().toISOString(),
    };

    try {
      const response = await axios.post("http://localhost:3000/message", message, {
        headers: { Authorization: `Bearer ${cookies.token}` },
      });

      // optimistic update
      setMessages((prev) => [...prev, { ...message, timestamp: response.data.timestamp }]);
      setTextArea("");
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleSendMessage = () => {
    if (textArea.trim()) addMessage();
  };

  const activeConversation = clickedUser
    ? {
        name: `${clickedUser?.name} ${clickedUser?.lastname}`,
        avatarUrl: clickedUser?.pfp1,
        messages: messages.map((msg) => ({
          content: msg.message,
          isOwnMessage: msg.from_id === user?.userId,
          timestamp: new Date(msg.timestamp).toLocaleTimeString(),
        })),
      }
    : null;

  return (
    <div className="min-h-screen w-screen overflow-hidden bg-white">
      {/* Sticky navbar at top */}
      <header className="sticky top-0 z-20 w-full bg-white/90 shadow-sm backdrop-blur">
        <Navbar />
      </header>

      {/* Main chat area: viewport minus navbar */}
      <main className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid h-[calc(100vh-96px)] grid-cols-1 gap-4 md:grid-cols-12">
          {/* Inbox (left) */}
          <motion.aside
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
            className="md:col-span-4 lg:col-span-3"
          >
            <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="h-full overflow-y-auto">
                <ChatInbox onSelectUser={handleSelectUser} />
              </div>
            </div>
          </motion.aside>

          {/* Conversation (right) */}
          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.05 }}
            className="md:col-span-8 lg:col-span-9"
          >
            <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {clickedUser ? (
                <ChatBox
                  conversation={activeConversation}
                  onSendMessage={handleSendMessage}
                  onTextChange={(e) => setTextArea(e.target.value)}
                  messageText={textArea}
                />
              ) : (
                <div className="flex h-full items-center justify-center p-6 text-slate-500">
                  Sélectionnez une conversation pour commencer.
                </div>
              )}
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
};

export default Chat;
