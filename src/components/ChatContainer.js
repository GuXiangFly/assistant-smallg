import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { sendMessage, addMessage } from "../store/chatSlice";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import "./ChatContainer.css";

const ChatContainer = () => {
  const dispatch = useDispatch();
  const { messages, isLoading, error } = useSelector((state) => state.chat);

  const handleSendMessage = async (messageText) => {
    // 添加用户消息到界面
    dispatch(addMessage({ text: messageText, isUser: true }));
    
    // 发送消息到后端
    dispatch(sendMessage(messageText));
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>智能助手</h1>
        <div className="status-indicator">
          {isLoading ? "正在思考..." : "在线"}
        </div>
      </div>
      
      <MessageList messages={messages} isLoading={isLoading} />
      
      <MessageInput onSendMessage={handleSendMessage} disabled={isLoading} />
      
      {error && (
        <div className="error-message">
          连接错误: {error}
        </div>
      )}
    </div>
  );
};

export default ChatContainer;
