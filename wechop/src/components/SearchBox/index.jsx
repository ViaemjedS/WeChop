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
import { useNavigate } from 'react-router-dom';
const SearchBox = (props) => {
    // 从props接收query参数，默认为空字符串
    const { handleQuery, page = 'home', onSearch, query = '' } = props;
    // 使用useState初始化，并将props中的query作为初始值
    const [internalQuery, setInternalQuery] = useState(query);
    const queryRef = useRef(null);
    const navigate = useNavigate();

    // 添加useEffect监听外部query变化，确保内外状态同步
    useEffect(() => {
        setInternalQuery(query);
        // 如果传入了新的query，也更新输入框的值
        if (queryRef.current) {
            queryRef.current.value = query;
        }
    }, [query]);

    const handleChange = (e) => {
        let val = e.currentTarget.value;
        setInternalQuery(val);
    }

    const clearQuery = () => {
        setInternalQuery("");
        queryRef.current.value = "";
        queryRef.current.focus();
    }

    // 修改其他使用query的地方为internalQuery
    const handleQueryDebounce = useMemo(() => {
        return debounce(handleQuery, 300);
    }, [])

    const displayStyle = internalQuery?{display: 'block'}:{display:'none'};
    useEffect(() => {
        handleQueryDebounce(internalQuery);
    }, [internalQuery])

    // 处理回车键
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && internalQuery.trim()) {
            onSearch?.(internalQuery);
        }
    };

    // 处理搜索按钮点击
    const handleSearchClick = () => {
        if (internalQuery.trim()) {
            onSearch?.(internalQuery);
        }
    };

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
        <div className={`${styles.wrapper} 
        ${page==='home'?styles['wrapper-home']:styles['wrapper-search']}`} 
        onClick={handleFocus}>
            <ArrowLeft onClick={() => navigate(-1)} style={{ color: '#666' }} />
            <Search className={styles.searchIcon} />
            <input 
                type="text"
                className={styles.ipt}
                placeholder='搜索店铺/美食'
                ref={queryRef}
                onChange={handleChange}
                onClick={handleFocus} 
                onKeyDown={handleKeyDown} 
                value={internalQuery} // 绑定输入框的值到internalQuery
            />
            <div 
                className={styles.clearButton}
                onClick={clearQuery}
                style={displayStyle}
            >
                <Close size={20} color="#666" />
            </div>
            {/* 添加搜索按钮 */}
            <div className={styles.searchButton} onClick={handleSearchClick}>
                <span className={styles.searchText}>搜索</span>
            </div>
        </div>
    )
}

export default memo(SearchBox)