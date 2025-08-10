import {
    create
} from 'zustand'

import {
    doLogin
} from '@/api/user'

export const useUserStore = create(set => ({
    user: null,
    isLogin: !!localStorage.getItem('token'), // 初始化时检查token

    login: async({username="", password=""}) => {
        try {
            const res = await doLogin({username, password});
            const {token, data: user} = res;
            localStorage.setItem('token', token);
            set({
                user,
                isLogin: true
            });
        } catch (error) {
            // 抛出错误让组件处理
            throw new Error(error.message || '登录失败');
        }
    },
    logout: () => {
        localStorage.removeItem('token');// 移除token
        set({
            user: null, 
            isLogin: false,
        })
    },
    // 初始化用户状态
    initUser: () => {
        const token = localStorage.getItem('token');
        if (token) {
            set({
                isLogin: true
            });
        }
    }
}))