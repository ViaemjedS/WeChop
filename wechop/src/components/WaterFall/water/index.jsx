import {
    useEffect,
    useRef,
} from 'react'
import ImageCard from '@/components/ImageCard'
import styles from './water.module.css'
const Water = (props) => {
    const loader = useRef(null)
    const {
        loading,
        fetchMore,
        images,
    } = props
    useEffect(() => {
        const observer = new IntersectionObserver(([entry], obs) => {
            if (entry.isIntersecting) {
                fetchMore();
            }
        })
        if (loader.current) observer.observe(loader.current);
        return () => observer.disconnect()
    }, [])
    return (
        <>
            <div className={styles.wrapper}>
                <div className={styles.column}>
                    {
                        images.filter((_, i) => i % 2 === 0 ).map(img => (
                            <ImageCard key={img.id} {...img}/>
                        ))  
                    }
                </div>
                <div className={styles.column}>
                    {
                        images.filter((_, i) => i % 2 !== 0).map(img => (
                            <ImageCard key={img.id} {...img}/>
                        ))
                    }
                </div>
                <div ref={loader} className={styles.loader}>加载中</div>
            </div>
        </>
    )
}

export default Water