import axios from './config'

export const getImages = (page, province) => {
    return axios.get('/images', {
        params: {
            page,
            province // 添加省份参数
        }
    })
}