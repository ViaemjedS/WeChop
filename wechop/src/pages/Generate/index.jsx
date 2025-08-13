import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';  // 导入useNavigate钩子
import styles from './generate.module.css'
import { useUserStore } from '@/store/useUserStore';
const Generate = () => {
    const navigate = useNavigate();  // 初始化navigate函数
    const { updateAvatar } = useUserStore();
    const uploadImageRef = useRef(null);
    const [imgPreview, setImgPreview] = useState(
        "https://res.bearbobo.com/resource/upload/W44yyxvl/upload-ih56twxirei.png"
    )
    const uploadUrl = 'https://api.coze.cn/v1/files/upload'
    const workflowUrl = 'https://api.coze.cn/v1/workflow/run'
    const workflow_id = '7537896445798744103';
    const patToken = import.meta.env.VITE_PAT_TOKEN;
    const [description, setDescription] = useState("");
    const [style, setStyle] = useState("写实");
    const [degree, setDegree] = useState(5);
    const [imgUrl, setImgUrl] = useState("");
    const [status, setStatus] = useState("");

    const replaceAvatar = () => {
        if (!imgUrl) {
            setStatus('请先生成图片');
            setTimeout(() => setStatus(''), 3000);
            return;
        }
        updateAvatar(imgUrl);  // 更新头像
        setStatus('头像替换成功');
        setTimeout(() => {
            navigate('/account');  // 跳转到Account页面
        }, 1500);
    }
    const uploadFile = async () => {
        // 请求体对象
        const formData = new FormData();
        const input = uploadImageRef.current;
        // 如果没有文件，返回特殊标识
        if (!input.files || input.files.length <= 0) {
            return 'no-image';
        }   
        formData.append('file', input.files[0]);

        const res = await fetch(uploadUrl, {
            method: 'POST',
            headers: {'Authorization': `Bearer ${patToken}`},
            body: formData,
        });
        const ret = await res.json();

        if (ret.code !== 0) { status.value = ret.msg; return; }
        return ret.data.id;
    }

    const updateImageData = () => {
        const input = uploadImageRef.current;

        if (!input.files || input.files.length === 0) {
            return;
        }
        const file = input.files[0];

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (e) => {
            setImgPreview(e.target?.result);
        };
        
        reader.onerror = () => {
            console.error('文件读取失败');
        };
    };
    const generate = async () => {
        setStatus("处理中...")
        const file_id = await uploadFile();
        if (file_id === 'no-image') {
        setStatus("无图模式，正在生成...");
        } else if (file_id) {
            setStatus("图片上传成功，正在生成...");
        } else {
            setStatus("上传失败，请重试");
            return;
        }

        const parameters = {
            picture: file_id === 'no-image' ? '' : JSON.stringify({ file_id }),
            style: style,
            degree: degree,
            description: description
        };
        const res =  await fetch(workflowUrl, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${patToken}`, 
                'Content-Type': 'application/json', 
            },
            body: JSON.stringify({ workflow_id, parameters, }),
        });
        const ret = await res.json();
        if (ret.code !== 0) { setStatus(ret.msg); return; }
        const data = JSON.parse(ret.data); 
        setStatus(''); 
        setImgUrl(data.data);
    }
    return (
        <div className={styles.container}>
            {/* 添加独特类名的返回按钮 */}
            <button 
                onClick={() => navigate(-1)} 
                className={styles['generate-back-btn']}
            >
                返回
            </button>
            <div className={styles.input}>
                <div className={styles.fileInput}>
                    <input
                        ref={uploadImageRef}
                        type="file"
                        id="image"
                        name="image"
                        accept="image/*"
                        onChange={updateImageData}
                    />
                </div>
                 <img src={imgPreview} alt="preview" className={styles.preview} />
                 <div className={styles.settings}>
                    <div className={styles.selection}>
                        <label>风格:</label>
                        <select value={style} onChange={(e) => setStyle(e.target.value)}>
                            <option value="写实">写实</option>
                            <option value="乐高">乐高</option>
                            <option value="国漫">国漫</option>
                        </select>
                    </div>
                    <div className={styles.selection}>
                        <label>生成强度:</label>
                        <input
                            type="range"
                            min="1"
                            max="10"
                            value={degree}
                            onChange={(e) => setDegree(parseInt(e.target.value))}
                            className={styles.slider}
                        />
                        <span>{degree}</span>
                    </div>
                    <div className={styles.selection}>
                        <label>描述:</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="输入图片描述..."
                            className={styles.textarea}
                        />
                    </div>
                 </div>
                 <div className={styles.generate}>
                    <button onClick={generate} className={styles['base-button']}>生成</button>
                </div>
            </div>
            <div className={styles.output}>
                <div className={styles.generated}>
                    {imgUrl && <img src={imgUrl} alt="" />}
                    {status && <>{status}</>}
                </div>
                {imgUrl && (
                <button 
                    onClick={replaceAvatar} 
                    className={styles.replaceAvatarBtn}
                >
                    替换你的头像
                </button>)}
            </div>
        </div>
    )
}

export default Generate;
