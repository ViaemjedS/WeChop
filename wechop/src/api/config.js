import axios from 'axios';

axios.defaults.baseURL='http://localhost:5173/api';

axios.interceptors.request.use((config)=>{
    const token = localStorage.getItem('token')||"";
    if (token) {
         config.headers.Authorization = `Bearer ${token}`
    }
    return config;

})
// 响应拦截器
axios.interceptors.response.use((res)=>{

    return res.data;
})


export default axios;