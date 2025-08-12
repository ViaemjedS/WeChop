import { useState } from "react";
import styles from "./moments.module.css";
import { useUserStore } from "@/store/useUserStore";
import { useMomentStore } from "@/store/useMomentStore";
import {
  StarO,
} from '@react-vant/icons'
const Moments = () => {
  // 移除类型注解
  const {
    addPost,
    likePost,
    favoritePost,
    unfavoritePost,
    getPostsByTab,
    favoritePostIds,
  } = useMomentStore();
  const { userInfo } = useUserStore(); // 获取全局用户信息

  const [activeTab, setActiveTab] = useState("latest");
  const [inputValue, setInputValue] = useState("");
  const [selectedImage, setSelectedImage] = useState("");
  const [likedPosts, setLikedPosts] = useState({});

  // 根据当前标签获取帖子
  const displayedPosts = getPostsByTab(activeTab, userInfo);

  // 发布帖子处理函数
  const handlePublish = () => {
    if (!inputValue.trim()) {
      alert("请输入内容");
      return;
    }

    const newPost = {
      id: Date.now(),
      userId: userInfo.id || 1000,
      content: inputValue,
      image: selectedImage,
      likeCount: 0,
      commentCount: 0,
      avatar: userInfo.avatar,
      nickname: userInfo.nickname,
      time: "刚刚",
    };

    // 使用store的方法添加新帖子
    addPost(newPost);

    // 清空输入和选中的图片
    setInputValue("");
    setSelectedImage("");
  };

  // 处理图片选择
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // 这里简化处理，实际项目中可能需要上传图片到服务器
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };
  // 处理点赞
  const handleLike = (postId) => {
    if (!likedPosts[postId]) {
      likePost(postId);
      setLikedPosts((prev) => ({ ...prev, [postId]: true }));
    }
  };

  // 处理收藏
  const handleFavorite = (postId) => {
    if (favoritePostIds.includes(postId)) {
      unfavoritePost(postId);
    } else {
      favoritePost(postId);
    }
  };

  return (
    <div className={styles.container}>
      {/* 顶部发布区域 */}
      <div className={styles.topBar}>
        <div className={styles.userInfo}>
          <img src={userInfo.avatar} alt="用户头像" className={styles.avatar} />
          <div className={styles.inputContainer}>
            <input
              type="text"
              placeholder="分享你的想法..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className={styles.input}
            />
            {selectedImage && (
              <div className={styles.selectedImageContainer}>
                <img
                  src={selectedImage}
                  alt="预览图"
                  className={styles.selectedImage}
                />
                <button
                  onClick={() => setSelectedImage("")}
                  className={styles.removeImage}
                >
                  ×
                </button>
              </div>
            )}
          </div>
          <div className={styles.actionBar}>
            <label className={styles.imageUpload}>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className={styles.fileInput}
              />
              <span className={styles.icon}>📷</span>
            </label>
            <button onClick={handlePublish} className={styles.publishButton}>
              发布
            </button>
          </div>
        </div>
      </div>

      {/* 导航标签栏 */}
      <div className={styles.tabBar}>
        <div className={styles.tabContainer}>
          <button
            className={`${styles.tab} ${
              activeTab === "all" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("all")}
          >
            全部
          </button>
          <button
            className={`${styles.tab} ${
              activeTab === "following" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("following")}
          >
            关注
          </button>
          <button
            className={`${styles.tab} ${
              activeTab === "hot" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("hot")}
          >
            热门
          </button>
          <button
            className={`${styles.tab} ${
              activeTab === "latest" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("latest")}
          >
            最新
          </button>
        </div>
      </div>

      {/* 内容列表区 */}
      <div className={styles.contentList}>
        {displayedPosts.map((post) => (
          <div key={post.id} className={styles.postCard}>
            <div className={styles.postHeader}>
              <img
                src={post.avatar}
                alt="用户头像"
                className={styles.postAvatar}
              />
              <div className={styles.postUserInfo}>
                <h3 className={styles.postNickname}>{post.nickname}</h3>
                <p className={styles.postTime}>{post.time}</p>
              </div>
            </div>
            <p className={styles.postContent}>{post.content}</p>
            {post.image && (
              <img
                src={post.image}
                alt="帖子图片"
                className={styles.postImage}
              />
            )}{" "}
            <div className={styles.postActions}>
              <button
                onClick={() => handleLike(post.id)}
                className={`${styles.actionButton} ${
                  likedPosts[post.id] ? styles.liked : ""
                }`}
              >
                <span className={styles.icon}>❤️</span>
                <span className={styles.count}>{post.likeCount}</span>
              </button>
              <button className={styles.actionButton}>
                <span className={styles.icon}>💬</span>
                <span className={styles.count}>{post.commentCount}</span>
              </button>
              <button
                onClick={() => handleFavorite(post.id)}
                className={`${styles.actionButton} ${
                  favoritePostIds.includes(post.id) ? styles.favorited : ""
                }`}
              >
                <span className={styles.icon}><StarO/></span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Moments;
