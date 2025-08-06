import {
    memo,
    useRef,
    useState,
    useEffect,
    useMemo,
} from 'react';
import {
    ArrowLeft,
    Search,
    Close
} from '@react-vant/icons'
import styles from './search.module.css'
import debounce from '@/utils';
const SearchBox = (props) => {
    const [query, setQuery] = useState("");
    const { handleQuery} = props;
    const queryRef = useRef(null);
    const handleChange = (e) => {
        let val = e.currentTarget.value;
        setQuery(val);
    }
    const clearQuery = () => {
        setQuery("");
        queryRef.current.value = "";
        queryRef.current.focus();
    }

    const handleQueryDebounce = useMemo(() => {
        return debounce(handleQuery, 300);
    }, [])

    const displayStyle = query?{display: 'block'}:{display:'none'};
    useEffect(() => {
        handleQueryDebounce(query);
    }, [query])

    // 添加组件挂载时自动聚焦的逻辑
    useEffect(() => {
        // 使用微任务延迟聚焦，确保组件完全渲染,这样就不会出现
        // 文本光标指示符在搜索框上方的情况了
        const timeout = setTimeout(() => {
            if (queryRef.current) {
                queryRef.current.focus();
            }
        }, 0);

        return () => clearTimeout(timeout);
    }, [])

    // 添加点击搜索框时强制聚焦的处理程序
    const handleFocus = () => {
        if (queryRef.current) {
            queryRef.current.focus();
        }
    }

    return (
        <div className={styles.wrapper} onClick={handleFocus}>
            <ArrowLeft onClick={() => history.go(-1)} style={{ color: '#666' }} />
            <Search className={styles.searchIcon} />
            <input 
                type="text"
                className={styles.ipt}
                placeholder='搜索店铺/美食'
                ref={queryRef}
                onChange={handleChange}
                onClick={handleFocus} // 确保点击输入框时也强制聚焦
            />
            <div 
                className={styles.clearButton}
                onClick={clearQuery}
                style={displayStyle}
            >
                <Close size={20} color="#666" />
            </div>
        </div>
    )
}

export default memo(SearchBox)