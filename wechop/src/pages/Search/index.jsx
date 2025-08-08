import styles from './search.module.css';
import { 
  useState, 
  useEffect, 
  useRef, 
  memo
} from 'react';
import useTitle from '@/hooks/useTitle';
import SearchBox from '@/components/SearchBox';
// 添加useSearchStore导入
import useSearchStore from '@/store/useSearchStore';

const HotListItems = memo((props) => {
  const { hotList } = props;
  return (
    <div className={styles.hot}>
      <h1>热门推荐</h1>
      <div className={styles['item-list']}>
        {hotList.map((item) => (
          <div key={item.id} className={styles.item}>
            <span className={styles['article-title']}>{item.res}</span>
            <div className={styles['article-hot']}>
              <span className={styles['hot-icon']}>🔥</span>
              <span className={styles['hot-number']}>{5000-item.id*33}</span>
              <span className={styles['hot-text']}>热度</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

const Search = () => {
  const [query, setQuery] = useState('');
  const [longPressTimer, setLongPressTimer] = useState(null);
  const [pressPosition, setPressPosition] = useState({ x: 0, y: 0 });
  const searchContainerRef = useRef(null); // 添加ref引用搜索容器
  const {
    hotList,
    setHotList,
    suggestList,
    setSuggestList,
    searchHistory,
    addSearchHistory,
    clearSearchHistory,
    deleteSearchHistoryItem,
  } = useSearchStore();

  // 设置标题
  useEffect(() => {
    useTitle('搜索');
  }, []);

  // 设置热门推荐列表
  useEffect(() => {
    setHotList();
  }, []);

  // 添加点击外部关闭搜索列表的功能
  useEffect(() => {
    const handleClickOutside = (event) => {
      // 如果搜索容器存在且点击事件的目标不在搜索容器内
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setQuery(''); // 清空搜索内容，关闭搜索列表
      }
    };

    // 监听全局点击事件
    document.addEventListener('mousedown', handleClickOutside);

    // 组件卸载时移除事件监听
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  const handleQuery = (query) => {
    setQuery(query);
    if (query) {
      setSuggestList(query);
    }
  };

  const suggestListStyle = {
    display: query === '' ? 'none' : 'block'
  };

  // 处理搜索
  const handleSearch = (keyword) => {
      setQuery(keyword);
      addSearchHistory(keyword); // 保存搜索历史
      setSuggestList(keyword);
  };

  /* 长按删除单个搜索列表的item 相关函数 */
  // 长按开始处理函数
  const handleLongPressStart = (e, item) => {
    // 记录按下位置，用于判断是否是滑动而非长按
    setPressPosition({ x: e.touches[0].clientX, y: e.touches[0].clientY });

    // 设置1秒后执行的定时器
    const timer = setTimeout(() => {
      deleteSearchHistoryItem(item);
    }, 1000);

    setLongPressTimer(timer);
  };

  // 长按移动处理函数
  const handleLongPressMove = (e) => {
    if (!longPressTimer) return;

    // 计算移动距离
    const moveX = Math.abs(e.touches[0].clientX - pressPosition.x);
    const moveY = Math.abs(e.touches[0].clientY - pressPosition.y);

    // 如果移动超过5像素，则取消长按
    if (moveX > 5 || moveY > 5) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  // 长按结束处理函数
  const handleLongPressEnd = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  return (
    <div className={styles.container}>
        <div className={styles.wrapper} ref={searchContainerRef}> 
            <SearchBox 
                handleQuery={handleQuery} 
                page="search"  
                onSearch={handleSearch} 
                query={query} // 将query状态传递给SearchBox
            />
        <div className={styles.list} style={suggestListStyle}>
          {suggestList.map((item) => (
            <div key={item} className={styles.item} onClick={() => handleSearch(item)}>
              {item}
            </div>
          ))}
        </div>
      </div>
      {/* 显示搜索历史 */}
      {searchHistory.length > 0 && (
        <div className={styles.history}>
          <div className={styles.historyHeader}>
              <h1>搜索历史</h1>
              <button onClick={clearSearchHistory} className={styles.clearButton}>
                  清除
              </button>
          </div>
          <div className={styles.historyList}>
              {searchHistory.map((item, index) => (
                  <div 
                    key={index} 
                    className={styles.item} 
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
      )}
      <HotListItems hotList={hotList} />
    </div>
  );
};

export default Search;