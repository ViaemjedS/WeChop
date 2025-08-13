import { lazy, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./home.module.css";
import useTitle from "@/hooks/useTitle";
import { useShopStore } from "@/store/useShopStore"; 
import { useUserStore } from "@/store/useUserStore";
const SelectedProvince = lazy(() => import('@/components/SelectedProvince'));
const SearchBox = lazy(() => import('@/components/SearchBox'));
const Carousel = lazy(() => import('@/components/Carousel'));
const WaterFall = lazy(() => import('@/components/WaterFall'));
const Home = () => {
  const navigate = useNavigate();
  const searchContainerRef = useRef(null);
  const { resetWaterfall, fetchMore } = useShopStore();
  const { isLogin, user, userInfo } = useUserStore();
  useEffect(() => {
    useTitle("众筷监");
  }, []);
  
  useEffect(() => {
    useUserStore.getState().initUser();
  }, []);
  // 在组件挂载后，为搜索框容器添加点击事件监听器
  useEffect(() => {
    if (searchContainerRef.current) {
      const handleClick = () => {
        navigate("/search");
      };
      searchContainerRef.current.addEventListener("click", handleClick);

      return () => {
        if (searchContainerRef.current) {
          searchContainerRef.current.removeEventListener("click", handleClick);
        }
      };
    }
    return () => {};
  }, [navigate]); // 添加 navigate 到依赖项数组
  // 空的handleQuery函数，因为我们不需要在输入时执行任何操作
  const handleQuery = () => {};

  // 省份切换处理函数
  const handleProvinceChange = (province) => {
    // console.log("选中的省份:", province);
    // 重置瀑布流数据
    resetWaterfall(province);
    // 重新加载数据
    fetchMore();
  };
  return (
    <div className={styles.container}>
      <div className={`flex flex-col ${styles["header-wrapper"]}`}>
        <div className={styles["header-wrapper-content"]}>
          <img
            className={styles["mobile-wechop-log-pic"]}
            src="imgs/众筷监.png"
            alt="众筷监"
          />
          <img
            className={styles["mobile-wechop-log-text"]}
            src="imgs/logo-text.png"
            alt="众人用筷，共同监督"
          />
          <div className={styles.login}>
            {isLogin ? (
              // 登录成功：显示头像
              <img
                className={styles["avatar"]}
                src={userInfo?.avatar || "imgs/默认头像.png"}
                alt="用户头像"
                style={{ cursor: "pointer", width: "36px", height: "36px", borderRadius: "50%" }}
                onClick={() => navigate("/account")}
              />
            ) : (
              // 未登录：显示登录按钮
              <span
                className={styles["login-button"]}
                onClick={() => navigate("/account")}
              >
                登录
              </span>
            )}
          </div>
        </div>
      </div>
      <div
        className={`flex ${styles["top-nav-wrapper"]} ${styles["mobile-top-nav-wrapper"]}`}
      >
        <SelectedProvince
          defaultProvince="上海"
          onProvinceChange={handleProvinceChange}
        />
        {/* 添加一个容器，并设置ref属性 */}
        <div
          ref={searchContainerRef}
          className={styles["search-bar"]}
          style={{ cursor: "pointer" }}
        >
          <SearchBox handleQuery={handleQuery} page="home" />
          {/* 指定page为home */}
        </div>
      </div>
      <div className={styles["carousel-wrapper"]}>
        <Carousel />
      </div>
      <div className={styles["waterfall"]}>
        <WaterFall />
      </div>
    </div>
  );
};

export default Home;