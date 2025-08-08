import { memo } from 'react';
import styles from './searchHistory.module.css';

const SearchHistory = memo(({ searchHistory = [], clearSearchHistory, handleSearch, handleLongPressStart, handleLongPressMove, handleLongPressEnd }) => {
  // 确保searchHistory是数组
  const safeSearchHistory = Array.isArray(searchHistory) ? searchHistory : [];
  
  return (
    <div className={styles.history}>
      <div className={styles.historyHeader}>
        <h1>搜索历史</h1>
        <button onClick={clearSearchHistory} className={styles.clearButton}>
          清除
        </button>
      </div>
      <div className={styles.historyList}>
        {safeSearchHistory.map((item, index) => (
          <div 
            key={index} 
            className={styles["history-item"]} 
            onClick={() => handleSearch(item)} 
            onTouchStart={(e) => handleLongPressStart(e, item)} 
            onTouchMove={handleLongPressMove} 
            onTouchEnd={handleLongPressEnd} 
            onTouchCancel={handleLongPressEnd}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
});

export default SearchHistory;