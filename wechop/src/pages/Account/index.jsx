import { useEffect, useState } from "react";
import useTitle from "@/hooks/useTitle";
import styles from "./account.module.css";
import { useUserStore } from "@/store/useUserStore";
import { useNavigate } from "react-router-dom";
import { Image, CellGroup, Cell, ActionSheet, } from "react-vant";
import { ServiceO, ClockO, StarO, SettingO } from "@react-vant/icons";
const Account = () => {
  const navigate = useNavigate(); // 新增：初始化导航
  const { logout } = useUserStore();

  useEffect(() => {
    useTitle("我的");
  }, []);

  const [userInfo, setUserInfo] = useState({
    nickname: "admin",
    level: "2",
    slogan: "食品安全，用户放心",
    avatar: "imgs/默认头像.png",
  });
  const [showActionSheet, setShowActionSheet] = useState(false);

  // 修改handleLogout函数
  const handleLogout = () => {
        logout();
        navigate("/"); 
  };
  const handleAction = async (e) => {
    if (e.type === 1) {
      // AI 生成头像
      const text = `
                昵称: ${userInfo.nickname}
                slogan: ${userInfo.slogan}
            `;
      const newAvatar = await generateAvatar(text);
    } else if (e.type === 2) {
      // 图片上传
      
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
      color: "#00000",
      type: 2,
    },
  ];

  return (
    <div className={styles.container}>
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
        ></ActionSheet>

        <button className={styles.logoutButton} onClick={handleLogout}>
          退出登录
        </button>
      </div>
    </div>
  );
};

export default Account;
