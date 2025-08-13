import { useState, useEffect } from "react";
import useTitle from "@/hooks/useTitle";
import { Button, Input, Loading, Toast } from "react-vant";
import { AIChat } from "@/llm";
import styles from "./chat.module.css";
import { useUserStore } from "@/store/useUserStore";
const Chat = () => {
  useEffect(() => {
    useTitle("AI助手");
  }, []);
  const { user, userInfo } = useUserStore();
  const [text, setText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      content: "你好呀，我是小筷。你的专属AI助手，会为你提供关于食品安全方面的知识，有什么不懂的地方可以问我，(●'◡'●)。",
      role: "assistant",
    },
    {
      role: "system",
      content:
        "你是 AI助手 小筷，是一款名为众筷监软件的AI助手，这款软件旨在“众人用筷，共同监督”,你会为用户提供安全，有帮助，准确的回答关于食品安全的知识。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。",
    },
  ]);
  const handleChat = async () => {
    if (text.trim() === "") {
      Toast.info({
        message: "内容不能为空",
      });
      return;
    }
    setIsSending(true);
    setText("");
    setMessages((prev) => {
      return [
        ...prev,
        {
          role: "user",
          content: text,
        },
      ];
    });
    const newMessage = await AIChat([
      {
        role: "user",
        content: text,
      },
    ]);

    setMessages((prev) => {
      return [...prev, newMessage.data];
    });
    setIsSending(false);
  };
  return (
    <div className={styles.chatContainer}>
      <div className={`flex-1 ${styles.chatArea}`}>
        {messages.filter(msg => msg.role !== "system")
        .map((msg, index) => (
          <div
            key={index}
            className={
              msg.role === "user" ? styles.messageRight : styles.messageLeft
            }
          >
            <img
              src={
                msg.role === "user"
                  ? userInfo?.avatar || "imgs/默认头像.png"
                  : "imgs/众筷监AI娘.png"
              }
              alt={msg.role === "user" ? "用户头像" : "AI头像"}
              className={styles.avatar}
            />
            <div className={styles.messageContent}>
              <div className={styles.nickname}>
                {msg.role === "user" ? user?.nickname || "用户" : "小筷"}
              </div>
              <div className={styles["text-container"]}>{msg.content}</div>
            </div>
          </div>
        ))}
      </div>
      <div className={`flex ${styles.inputArea}`}>
        <Input
          value={text}
          onChange={(e) => setText(e)}
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              handleChat();
            }
          }}
          placeholder="请输入内容"
          className={`flex-1 ${styles.input}`}
        />
        <Button disabled={isSending} type="primary" onClick={handleChat}>
          发送
        </Button>
        {isSending && (
          <div className="fixed-loading">
            <Loading type="ball" />
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;
