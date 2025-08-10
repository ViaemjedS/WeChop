import {create} from 'zustand'
import {getImages} from '@/api/home'

export const useShopStore = create((set,get) => ({
    images: [],
    page: 1,
    loading: false,
    fetchMore: async () => {
        if (get().loading) return;
        set({loading:true});
        const res = await getImages(get().page);
        const newImages = Array.isArray(res.data) ? res.data : [];
        set((state) => ({
            images: [...state.images, ...newImages],
            page: state.page + 1,
            loading: false
        }))
    },
    resetWaterfall: (province) => {
        set({
            images: [],
            page: 1,
            currentProvince: province || '上海',
            loading: false
        });
    }
}))