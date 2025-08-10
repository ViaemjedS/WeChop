import Mock from 'mockjs';
import jsonwebtoken from 'jsonwebtoken'
const {sign} = jsonwebtoken;
const secret = '!&123doddefhh';

const getImages = (page, pageSize=10) => {
    return Array.from({length:pageSize}, (_, i) => ({
        id: `${page}-${i}`,
        height: Mock.Random.integer(200,300),
        url: Mock.Random.image('300x400',Mock.Random.color(),'#fff', 'img'),
        name: Mock.Random.ctitle(3, 10),
        stars: Mock.Random.float(1.5,5),
        nums: Mock.Random.integer(10, 5000),
    }))
}

export default [
{
    url: '/api/search',
    method: 'get',
    timeout: 1000,
    response:(req,res) => {
        const keyword = req.query.keyword;
        let num = Math.floor(Math.random() * 10);
        let list = [];
        for (let i = 0; i < num; i++) {
            const randomData = Mock.mock({
                title: '@ctitle'
            })
            list.push(`${randomData.title}${keyword}`)
        }
        return {
            code: 0,
            data: list
        }
    },

},
{
    url: '/api/hotlist',
    method: 'get',
    timeout: 1000,
    response: (req, res) => {
        return {
            code: 0,
            data: [{
                id: '101',
                res: "小碗菜",
            },{
                id: '102',
                res: "沙县",
            },{
                id: '103',
                res: "烤鸡",
            }
        ]
        }
    }
},
{
    url: "/api/images",
    method: 'get',
    response: ({query}) => {
        const page = Number(query.page) || 1;
        return {
            code: 0,
            data: getImages(page)
        }
    }
},
{
    url: '/api/login',
    method: 'post',
    timeout: 2000, 
    response: (req, res) => {
        const {username, password} = req.body;
        if (username !== 'admin' || password !== '123456') {
            return {
                code: 1,
                message: '账号或密码错误'
            }
        }

        const token = sign({
            user: {
                id: "001",
                username: "admin"
            }
        }, secret, {
            expiresIn: '86400' //过期时间
        })
        // console.log(token, '——————');
        return {
            token,
            data: {
                id: "001",
                username: "admin"
            }
        }
    }
},
]