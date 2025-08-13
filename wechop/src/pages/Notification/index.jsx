import { useState } from 'react';
import styles from './notification.module.css';

const Notification = () => {
  const [activeTab, setActiveTab] = useState('message');

  const systemNotifications = [
    {
      id: 1,
      title: '系统升级通知',
      content: '为了给您提供更好的服务体验，系统将于今晚 23:00 进行例行维护升级',
      time: '10分钟前',
      isUnread: true,
    },
    {
      id: 2,
      title: '安全提醒',
      content: '检测到您的账号在异地登录，请确认是否为本人操作',
      time: '30分钟前',
      isUnread: true,
    },
    {
      id: 3,
      title: '活动通知',
      content: '618 年中大促即将开始，多重优惠等你来领取',
      time: '2小时前',
      isUnread: false,
    },
    {
      id: 4,
      title: '账户通知',
      content: '您的会员等级已升级为黄金会员，享受更多专属权益',
      time: '1天前',
      isUnread: false,
    }
  ];

  const privateMessages = [
    {
      id: 1,
      avatar: 'https://ai-public.mastergo.com/ai/img_res/9f82707ce0dcf04fc96f0a4cb00de516.jpg',
      name: '张美玲',
      lastMessage: '推荐你一家店',
      time: '刚刚',
      unreadCount: 2,
    },
    {
      id: 2,
      avatar: 'https://ai-public.mastergo.com/ai/img_res/9d25a38e81dca9b6b567701bb6438a76.jpg',
      name: '陈志强',
      lastMessage: '好的，那就这么定了',
      time: '5分钟前',
      unreadCount: 1,
    },
    {
      id: 3,
      avatar: 'https://ai-public.mastergo.com/ai/img_res/854e6af1816759d90d8b5a38e3fc18fb.jpg',
      name: '李文浩',
      lastMessage: '这家店感觉不卫生，你看看',
      time: '1小时前',
      unreadCount: 0,
    },
    {
      id: 4,
      avatar: 'https://ai-public.mastergo.com/ai/img_res/9de36ab1c652faa2c77a72c6a50957e4.jpg',
      name: '王晓琳',
      lastMessage: '听说有家巨好吃的店，快来看看',
      time: '2小时前',
      unreadCount: 0,
    }
  ];


  return (
    <div className={styles.container}>
      {/* 顶部导航栏 */}
      <header className={styles.header}>
        <h1 className={styles.title}>通知</h1>
      </header>

      {/* 标签切换栏 */}
      <div className={styles.tabBar}>
        <button
          className={`${styles.tabButton} ${activeTab === 'system' ? styles.systemActive : ''}`}
          onClick={() => setActiveTab('system')}
        >
          系统通知
        </button>
        <button
          className={`${styles.tabButton} ${activeTab === 'message' ? styles.active : ''}`}
          onClick={() => setActiveTab('message')}
        >
          私信
          {activeTab === 'message' && (
            <div className={styles.tabUnderline} />
          )}
        </button>
      </div>

      {/* 内容区域 */}
      <main className={styles.main}>
        {activeTab === 'system' ? (
          <div>
            {systemNotifications.map((notification) => (
              <div key={notification.id} className={styles.systemItem}>
                <div className={styles.systemContent}>
                  <div className={styles.systemInfo}>
                    <h3 className={styles.systemTitle}>
                      {notification.title}
                    </h3>
                    <p className={styles.systemText}>
                      {notification.content}
                    </p>
                    <p className={styles.systemTime}>
                      {notification.time}
                    </p>
                  </div>
                  {notification.isUnread && (
                    <div className={styles.unreadDot} />
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            {privateMessages.map((message) => (
              <div key={message.id} className={styles.messageItem}>
                <div className={styles.messageContent}>
                  <img
                    src={message.avatar}
                    alt={message.name}
                    className={styles.avatar}
                  />
                  <div className={styles.messageInfo}>
                    <div className={styles.messageHeader}>
                      <div className={styles.messageLeft}>
                        <h3 className={styles.userName}>
                          {message.name}
                        </h3>
                        <p className={styles.messageText}>
                          {message.lastMessage}
                        </p>
                      </div>
                      <div className={styles.messageRight}>
                        <span className={styles.messageTime}>
                          {message.time}
                        </span>
                        {message.unreadCount > 0 && (
                          <div className={styles.unreadBadge}>
                            {message.unreadCount}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Notification;
