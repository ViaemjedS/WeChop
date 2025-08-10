import { useEffect } from "react";
import { useUserStore } from "@/store/useUserStore";
import { useLocation, useNavigate } from "react-router-dom";

const RequireAuth = ({children}) => {
    const {isLogin, initUser} = useUserStore();
    const navigate = useNavigate();
    const {pathname} = useLocation();

    useEffect(() => {
        // 初始化用户状态
        initUser();
        
        // 检查登录状态
        const token = localStorage.getItem('token');
        if(!token) {
            navigate('/login', { 
                state: { from: pathname },
                replace: true 
            });
        }
    }, [pathname, navigate, initUser]);

    // 如果没有token，不渲染子组件
    if (!localStorage.getItem('token')) {
        return null;
    }

    return children;
}

export default RequireAuth;