import { useRef, useEffect } from "react"
import styles from './card.module.css'
import { Rate } from 'react-vant';
const ImageCard = (props) => {
    const { url, height, name, stars, nums } = props;
    const imgRef = useRef(null);
    useEffect(() => {
        const observer = new IntersectionObserver(([entry], obs) => {
            if(entry.isIntersecting) {
                const img = entry.target;
                const oImg = document.createElement('img');
                oImg.src = img.dataset.src;
                oImg.onload = function() {
                    img.src = img.dataset.src;
                }
                obs.unobserve(img);
            }
        })
        if(imgRef.current) observer.observe( imgRef.current );
    }, [])
    return (
        <div style={{height: `${height + 100}px`}} className={styles.card}>
            <img 
                ref={imgRef} 
                data-src={url} 
                className={styles.img} 
                height={{height: `${height}px`}}
                alt={name || "店铺图片"}
            />
            <div className={styles['card-container']}>
                <div className={styles.shopname}>
                    <span>{name}</span>
                </div>
                <div className={styles.rate}>
                    <span className={styles['rate-text']}>信誉</span>
                    <Rate value={stars} readOnly allowHalf size="16" />
                </div>
                <div className={styles['rate-content']}>
                    <span className={styles['rate-content__text']}>评价人数</span>
                    <span className={styles['rate-content__nums']}>{nums}</span>
                </div>
            </div>
        </div>
    )
}

export default ImageCard