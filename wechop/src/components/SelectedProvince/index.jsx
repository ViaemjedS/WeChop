import React, { useState, useEffect, useRef } from "react";
import styles from "./selectedProvince.module.css";

const provinces = [
  "北京",
  "天津",
  "上海",
  "重庆",
  "河北",
  "山西",
  "辽宁",
  "吉林",
  "黑龙江",
  "江苏",
  "浙江",
  "安徽",
  "福建",
  "江西",
  "山东",
  "河南",
  "湖北",
  "湖南",
  "广东",
  "海南",
  "四川",
  "贵州",
  "云南",
  "陕西",
  "甘肃",
  "青海",
  "台湾",
  "内蒙古",
  "广西",
  "西藏",
  "宁夏",
  "新疆",
  "香港",
  "澳门",
];

const SelectedProvince = ({ defaultProvince = "上海", onProvinceChange }) => {
  const [selectedProvince, setSelectedProvince] = useState(defaultProvince);
  const [showProvinceList, setShowProvinceList] = useState(false);
  const provinceRef = useRef(null);

  // 点击外部关闭下拉菜单
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (provinceRef.current && !provinceRef.current.contains(event.target)) {
        setShowProvinceList(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // 省份选择处理
  const handleProvinceSelect = (province) => {
    setSelectedProvince(province);
    setShowProvinceList(false);
    // 调用回调函数通知父组件省份变化
    if (typeof onProvinceChange === "function") {
      onProvinceChange(province);
    }
  };

  return (
    <div className={styles["province-select-container"]} ref={provinceRef}>
      <div
        className={styles["province-select-trigger"]}
        onClick={() => setShowProvinceList(!showProvinceList)}
      >
        <span className={styles["province-select-text"]}>
          {selectedProvince}
        </span>
        <span
          className={`${styles["province-select-arrow"]} ${
            showProvinceList ? styles["arrow-up"] : ""
          }`}
        >
          ▼
        </span>
      </div>

      {/* 省份下拉菜单 */}
      {showProvinceList && (
        <div className={styles["province-dropdown"]}>
          {provinces.map((province) => (
            <div
              key={province}
              className={`${styles["province-item"]} ${
                selectedProvince === province
                  ? styles["province-item-selected"]
                  : ""
              }`}
              onClick={() => handleProvinceSelect(province)}
            >
              {province}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SelectedProvince;
