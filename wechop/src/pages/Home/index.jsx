import {
    useEffect,
    useRef,
} from 'react'
import useTitle from '@/hooks/useTitle'
import { useNavigate } from 'react-router-dom'
import SearchBox from '@/components/SearchBox'
import styles from './home.module.css'
import Carousel from '@/components/Carousel'
const Home = () => {
    const navigate = useNavigate()
    const searchContainerRef = useRef(null)

    useEffect(() => {
        useTitle('众筷监')
    }, [])

    // 在组件挂载后，为搜索框容器添加点击事件监听器
    useEffect(() => {
        if (searchContainerRef.current) {
            const handleClick = () => {
                navigate('/search')
            }
            searchContainerRef.current.addEventListener('click', handleClick)

            return () => {
                if (searchContainerRef.current) {
                    searchContainerRef.current.removeEventListener('click', handleClick)
                }
            }
        }
        return () => {}
    }, [navigate]); // 添加 navigate 到依赖项数组
    // 空的handleQuery函数，因为我们不需要在输入时执行任何操作
    const handleQuery = () => {}
    return (
        <div>
            <div className={`flex flex-col ${styles['header-wrapper']}`}>
                <div className={styles['header-wrapper-content']}>
                    <img className={styles['mobile-wechop-log-pic']} src='imgs/众筷监.png' alt="众筷监"/>
                </div>
            </div>
            <div className={`flex ${styles['top-nav-wrapper']} ${styles['mobile-top-nav-wrapper']}`}>
                <div className="city-select-content">
                    <div className={styles['city-select-text']}>上海</div>
                    <div className={styles['city-select-drop']}></div>
                </div>
                {/* 添加一个容器，并设置ref属性 */}
                <div ref={searchContainerRef} className={styles['search-bar']} style={{ cursor: 'pointer' }}>
                    <SearchBox handleQuery={handleQuery} page="home" /> {/* 指定page为home */}
                </div>
            </div>
            <div className={styles['carousel-wrapper']}>
                <Carousel />
            </div>
        </div>
    )
}

export default Home