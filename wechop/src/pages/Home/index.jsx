import {
    useEffect,
    useRef,
} from 'react'
import useTitle from '@/hooks/useTitle'
import { useNavigate } from 'react-router-dom'
import SearchBox from '@/components/SearchBox'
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

            // 组件卸载时移除事件监听器
            return () => {
                // 添加检查确保searchContainerRef.current不为null
                if (searchContainerRef.current) {
                    searchContainerRef.current.removeEventListener('click', handleClick)
                }
            }
        }
        // 如果searchContainerRef.current为null，返回空的清理函数
        return () => {}
    }, [navigate])
    // 空的handleQuery函数，因为我们不需要在输入时执行任何操作
    const handleQuery = () => {}
    return (
        <div style={{ padding: '16px' }}>
            {/* 添加一个容器，并设置ref属性 */}
            <div ref={searchContainerRef} style={{ cursor: 'pointer' }}>
                <SearchBox handleQuery={handleQuery} />
            </div>
            <h1>Home</h1>
        </div>
    )
}

export default Home