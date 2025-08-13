import { useEffect, useRef } from "react";
import useTitle from "@/hooks/useTitle";
import styles from "./account.module.css";
import { useUserStore } from "@/store/useUserStore";
import { useNavigate } from "react-router-dom";
import { Image, CellGroup, Cell, ActionSheet, Toast } from "react-vant";
import { ServiceO, ClockO, StarO, SettingO } from "@react-vant/icons";
import { useState } from "react";

const Account = () => {
  const navigate = useNavigate();
  const { logout, userInfo, updateAvatar } = useUserStore();
  const fileInputRef = useRef(null);
  const [showActionSheet, setShowActionSheet] = useState(false);

  useEffect(() => {
    useTitle("我的");
  }, []);

  // 修改handleLogout函数
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // 处理文件选择
  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // 验证文件类型
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      console.error('请选择 JPG、PNG 或 GIF 格式的图片');
      return;
    }

    // 验证文件大小 (5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      console.error('图片大小不能超过 5MB');
      return;
    }

    // 使用 FileReader 读取文件并预览
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageDataUrl = e.target.result;
      try {
        // 更新头像
        updateAvatar(imageDataUrl);
        console.log('头像上传成功');
      } catch (error) {
        console.error('更新头像失败:', error);
      }
    };

    reader.onerror = () => {
      console.error('图片读取失败，请重试');
    };

    reader.readAsDataURL(file);

    // 清空 input 值，允许重复选择同一文件
    event.target.value = '';
  };

  // 触发文件选择
  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleAction = async (e) => {
    setShowActionSheet(false);
    
    if (e.type === 1) {
      // AI生成头像 - 跳转到generate页面
      navigate('/generate');
    } else if (e.type === 2) {
      // 图片上传
      triggerFileSelect();
    }
  };

  const actions = [
    {
      name: "AI生成",
      color: "#ee0a24",
      type: 1,
    },
    {
      name: "上传头像",
      color: "#000000",  // 修正为有效的黑色
      type: 2,
    },
  ];

  return (
    <div className={styles.container}>
      {/* 隐藏的文件输入框 */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/gif"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
      
      <div className={styles.user}>
        <Image
          round
          width="64px"
          height="64px"
          src={userInfo.avatar}
          style={{ cursor: "pointer" }}
          onClick={() => setShowActionSheet(true)}
        />

        <div className={`ml4 ${styles.content}`}>
          <div className={styles.nickname}>昵称: {userInfo.nickname}</div>
          <div className={styles.level}>等级: {userInfo.level}</div>
          <div className={styles.slogan}>介绍: {userInfo.slogan}</div>
        </div>
      </div>
      <div className="mt3">
        <CellGroup inset>
          <Cell title="服务" icon={<ServiceO />} isLink />
        </CellGroup>
        <CellGroup inset className="mt2">
          <Cell title="收藏" icon={<StarO />} isLink />
          <Cell title="历史记录" icon={<ClockO />} isLink />
        </CellGroup>
        <CellGroup inset className="mt2">
          <Cell title="设置" icon={<SettingO />} isLink />
        </CellGroup>
        <ActionSheet
          visible={showActionSheet}
          actions={actions}
          cancelText="取消"
          onCancel={() => setShowActionSheet(false)}
          onSelect={(e) => handleAction(e)}
        />

        <button className={styles.logoutButton} onClick={handleLogout}>
          退出登录
        </button>
      </div>
    </div>
  );
};

export default Account;

