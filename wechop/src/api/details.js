import axios from './config'

export const getDetails = (page) => {
    return axios.get('/details', {
        params: {page}
    })
}