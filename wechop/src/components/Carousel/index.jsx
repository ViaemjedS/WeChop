import { Swiper } from 'react-vant';
import styles from './carousel.module.css'
import { images } from './data/images';
import { memo } from 'react';
const Carousel = () => {
    return (
        <div className={styles.swiper}>
            <Swiper
                autoplay={5000}
                showIndicators={true}
                indicatorColor="rgba(255, 255, 255, 0.5)"
                indicatorActiveColor="var(--color-bg-primary)"
                loop={true}
                touchable={true}
                preventClicks={false}
            >
                {images.map((image, index) => (
                    <Swiper.Item key={index}>
                        <img 
                            src={image} 
                            alt={`轮播图 ${index + 1}`}
                            className="w-full h-full object-cover"
                        />
                    </Swiper.Item>
                ))}
            </Swiper>
        </div>
    );
}

export default memo(Carousel) 