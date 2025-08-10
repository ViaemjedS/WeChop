import { useRef, useState } from 'react';
import { useUserStore } from '@/store/useUserStore';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './login.module.css';
import '@/styles/variables.css';

const Login = () => {
    const usernameRef = useRef();
    const passwordRef = useRef();
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useUserStore();
    
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState(''); // 'error' or 'success'

    const showMessage = (text, type = 'error') => {
        setMessage(text);
        setMessageType(type);
        setTimeout(() => {
            setMessage('');
            setMessageType('');
        }, 3000);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        const username = usernameRef.current.value.trim();
        const password = passwordRef.current.value.trim();
        
        if (!username || !password) {
            showMessage("请输入用户名和密码");
            return;
        }

        setLoading(true);
        try {
            if (username !== 'admin' || password !== '123456') {
                showMessage("用户名或密码错误");
                setLoading(false);
                return;
            }
            // 模拟登录成功，因为后端mock只返回成功
            // 实际项目中这里会调用真实的登录API
            await login({ username, password });
            showMessage("登录成功！", 'success');
            
            // 获取重定向路径
            const from = location.state?.from || '/';
            setTimeout(() => {
                navigate(from, { replace: true });
            }, 1000);
        } catch (error) {
            showMessage(error.message || "登录失败，请检查用户名和密码");
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        const username = usernameRef.current.value.trim();
        const password = passwordRef.current.value.trim();
        
        if (!username || !password) {
            showMessage("请输入用户名和密码");
            return;
        }

        if (password.length < 6) {
            showMessage("密码长度至少6位");
            return;
        }

        setLoading(true);
        try {
            // 模拟注册成功
            showMessage("注册成功！请登录", 'success');
            setTimeout(() => {
                setIsLogin(true);
                usernameRef.current.value = username;
                passwordRef.current.value = '';
            }, 1500);
        } catch (error) {
            showMessage(error.message || "注册失败，请重试");
        } finally {
            setLoading(false);
        }
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setMessage('');
        setMessageType('');
        // 清空表单
        if (usernameRef.current) usernameRef.current.value = '';
        if (passwordRef.current) passwordRef.current.value = '';
    };

    return (
        <div className={styles.container}>
            <div className={styles.loginCard}>
                <div className={styles.header}>
                    <h1 className={styles.title}>众筷监</h1>
                    <p className={styles.subtitle}>
                        {isLogin ? '欢迎回来，请登录您的账户' : '创建新账户，加入我们'}
                    </p>
                </div>

                {message && (
                    <div className={messageType === 'error' ? styles.errorMessage : styles.successMessage}>
                        {message}
                    </div>
                )}

                <form className={styles.form} onSubmit={isLogin ? handleLogin : handleRegister}>
                    <div className={styles.formGroup}>
                        <label htmlFor="username" className={styles.label}>
                            用户名
                        </label>
                        <input 
                            type="text" 
                            id="username" 
                            ref={usernameRef}
                            className={styles.input}
                            placeholder="请输入用户名"
                            required
                            disabled={loading}
                        />
                    </div>
                    
                    <div className={styles.formGroup}>
                        <label htmlFor="password" className={styles.label}>
                            密码
                        </label>
                        <input 
                            type="password" 
                            id="password" 
                            ref={passwordRef}
                            className={styles.input}
                            placeholder={isLogin ? "请输入密码" : "请输入密码（至少6位）"}
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className={styles.buttonGroup}>
                        <button 
                            type="submit" 
                            className={styles.loginButton}
                            disabled={loading}
                        >
                            {loading ? '处理中...' : (isLogin ? '登录' : '注册')}
                        </button>
                    </div>
                </form>

                <div className={styles.divider}>
                    {isLogin ? '还没有账户？' : '已有账户？'}
                </div>

                <button 
                    type="button" 
                    className={styles.registerButton}
                    onClick={toggleMode}
                    disabled={loading}
                >
                    {isLogin ? '立即注册' : '返回登录'}
                </button>
            </div>
        </div>
    );
};

export default Login;