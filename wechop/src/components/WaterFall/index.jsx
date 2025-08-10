import { useShopStore } from "@/store/useShopStore"
import { useEffect } from "react";
import Water from "./water";

const WaterFall = () => {
    const { loading, images, fetchMore} = useShopStore();
    useEffect(() => {
        fetchMore()
    }, []);
    return (
        <>
            <Water
                images={images} 
                fetchMore={fetchMore} 
                loading={loading} 
            />
        </>
    )
}

export default WaterFall