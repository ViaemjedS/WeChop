import {
    Tabbar,
} from 'react-vant'

import {
    useState,
    useEffect,
} from'react'

import {
    WapHomeO,
    EyeO,
    ChatO,
    UserO,
    InfoO,
} from '@react-vant/icons'

import {
    Outlet,
    useNavigate,
    useLocation,
} from 'react-router-dom'

// 菜单栏配置
const tabs = [
    { icon: <WapHomeO/>, title: '首页', path: '/home'},
    { icon: <EyeO/>, title: '筷圈', path: '/moments'},
    { icon: <ChatO/>, title: 'AI助手', path: '/chat'},
    { icon: <InfoO/>, title: '通知', path: '/notification'},
    { icon: <UserO/>, title: '我的账户', path: '/account'},
]

const MainLayout = () => {
    const [active, setActive] = useState('home');
    const navigate = useNavigate();
    const location = useLocation();
    useEffect(() => {
        const index = tabs.findIndex(
            tab => location.pathname.startsWith(tab.path)
        );
        if (index !== -1) {
            setActive(index); 
        }
    }, [location])
    return (
        <div 
            className="flex flex-col h-screen"
            style={{paddingBottom:"50px"}}    
        >
            <div className="flex-1">
                <Outlet />
            </div>
            {/* Tabbar */}
            <Tabbar 
                value={active} 
                onChange={
                    (key) => { 
                        setActive(key);
                        navigate(tabs[key].path);
                    }
                }
                style={{zIndex: 100}}
            >
                {tabs.map((tab,index) => (
                    <Tabbar.Item 
                        key={index}
                        icon={tab.icon}
                    >
                        {tab.title}
                    </Tabbar.Item>
                ))}
            </Tabbar>
        </div>
    )
}

export default MainLayout;