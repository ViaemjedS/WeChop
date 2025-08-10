import { useState, useEffect, useRef, lazy} from 'react';
import useTitle from '@/hooks/useTitle';
import useSearchStore from '@/store/useSearchStore';
import { getHotList } from '@/api/search';
import styles from './search.module.css';

const SearchBox = lazy(() => import('@/components/SearchBox'))
const SearchList = lazy(() => import('@/components/SearchList'))
const HotRecommendations = lazy(() => import('@/components/HotRecommendations'))
const SearchHistory = lazy(() => import('@/components/SearchHistory'))
const Search = () => {
  const [query, setQuery] = useState('');
  const longPressTimerRef = useRef(null);
  const [pressPosition, setPressPosition] = useState({ x: 0, y: 0 });
  const searchContainerRef = useRef(null);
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
  const abortControllerRef = useRef(new AbortController());

  useEffect(() => {
    useTitle('搜索');
  }, []);

  useEffect(() => {
    const fetchHotList = async () => {
      try {
        const res = await getHotList(abortControllerRef.current.signal);
        setHotList(res.data);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Failed to fetch hot list:', error);
        }
      }
    };

    fetchHotList();

    return () => {
      abortControllerRef.current.abort();
      abortControllerRef.current = new AbortController();
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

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

  const handleSearch = (keyword) => {
    setQuery(keyword);
    addSearchHistory(keyword);
    setSuggestList(keyword);
  };

  const handleLongPressStart = (e, item) => {
    setPressPosition({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    longPressTimerRef.current = setTimeout(() => {
      deleteSearchHistoryItem(item);
    }, 1000);
  };

  const handleLongPressMove = (e) => {
    if (!longPressTimerRef.current) return;
    const moveX = Math.abs(e.touches[0].clientX - pressPosition.x);
    const moveY = Math.abs(e.touches[0].clientY - pressPosition.y);
    if (moveX > 5 || moveY > 5) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const handleLongPressEnd = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (longPressTimerRef.current) {
        clearTimeout(longPressTimerRef.current);
        longPressTimerRef.current = null;
      }
    };
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.wrapper} ref={searchContainerRef}>
        <SearchBox
          handleQuery={handleQuery}
          page="search"
          onSearch={handleSearch}
          query={query}
        />
        <SearchList suggestList={suggestList} handleSearch={handleSearch} query={query} />
      </div>
      {searchHistory.length > 0 && (
        <SearchHistory
          searchHistory={searchHistory}
          clearSearchHistory={clearSearchHistory}
          handleSearch={handleSearch}
          handleLongPressStart={handleLongPressStart}
          handleLongPressMove={handleLongPressMove}
          handleLongPressEnd={handleLongPressEnd}
        />
      )}
      <HotRecommendations hotList={hotList} />
    </div>
  );
};

export default Search;
