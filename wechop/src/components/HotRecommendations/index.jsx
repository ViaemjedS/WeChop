import { memo } from 'react';
import styles from './hotRecommendations.module.css';

const HotRecommendations = memo(({ hotList = [] }) => {
  // 确保hotList是数组
  const safeHotList = Array.isArray(hotList) ? hotList : [];
  
  return (
    <div className={styles.hot}>
      <h1>热门推荐</h1>
      <div className={styles['item-list']}>
        {safeHotList.map((item) => (
          <div key={item.id} className={styles['hot-item']}>
            <span className={styles['article-title']}>{item.res}</span>
            <div className={styles['article-hot']}>
              <span className={styles['hot-icon']}>🔥</span>
              <span className={styles['hot-number']}>{5000 - item.id * 33}</span>
              <span className={styles['hot-text']}>热度</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default HotRecommendations;
