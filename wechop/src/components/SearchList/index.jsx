import { memo } from 'react';
import styles from './searchList.module.css';

const SearchList = memo(({ suggestList = [], handleSearch, query }) => {
  const suggestListStyle = {
    display: query === '' ? 'none' : 'block'
  };

  // 确保suggestList是数组
  const safeSuggestList = Array.isArray(suggestList) ? suggestList : [];

  return (
    <div className={styles.list} style={suggestListStyle}>
      {safeSuggestList.map((item) => (
        <div key={item} className={styles['suggest-item']} onClick={() => handleSearch(item)}>
          {item}
        </div>
      ))}
    </div>
  );
});

export default SearchList;
