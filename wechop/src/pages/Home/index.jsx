import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./home.module.css";

import SelectedProvince from "@/components/SelectedProvince";
import useTitle from "@/hooks/useTitle";
import SearchBox from "@/components/SearchBox";
import Carousel from "@/components/Carousel";
import WaterFall from "@/components/WaterFall";
import { useShopStore } from "@/store/useShopStore"; 
const Home = () => {
  const navigate = useNavigate();
  const searchContainerRef = useRef(null);
  const { resetWaterfall, fetchMore } = useShopStore();
  useEffect(() => {
    useTitle("众筷监");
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
          <SearchBox handleQuery={handleQuery} page="home" />{" "}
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
