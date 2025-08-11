const KIMI_CHAT_API_URL= "https://api.moonshot.cn/v1/chat/completions";

export const chat = async (
    messages,
    api_url=KIMI_CHAT_API_URL,
    api_key=import.meta.env.VITE_KIMI_API_KEY,
    model='moonshot-v1-8k'
) => {
    try {
        const response = await fetch(api_url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${api_key}`
            },
            body: JSON.stringify({
                model: model,
                messages,
                stream: false,
            })
        });
        const data = await response.json();
        return {
            code: 0,
            data: {
                role: 'assistant',
                content: data.choices[0].message.content
            }
        }
    } catch(err) {
        return {
            code: 0,
            msg: 'error...',
            data: {
                role: 'assistant', // 确保失败时也有role
                content: '抱歉，未能获取到回复'
            }
        }
    }
}

export const AIChat = async (messages) => {
    const res = await chat(
        messages,
    );
    return res;
}