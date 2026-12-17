# 科研图像色盲友好性检测系统 - 反馈功能后端

## 📋 功能说明

这是一个独立的反馈系统后端，用于接收和存储用户反馈信息。

### 反馈字段
- **专业**：用户的专业领域
- **需求**：用户使用系统的主要需求
- **更改建议**：用户的改进建议或意见

### 数据存储
- 所有反馈数据存储在 `feedback_data.json` 文件中
- 每条反馈包含唯一ID、时间戳、用户代理等元数据

---

## 🚀 快速开始

### 1. 安装依赖

```bash
cd "C:\Users\lenovo\Desktop\反馈系统后端"
npm install
```

### 2. 启动服务器

```bash
npm start
```

服务器将在 `http://localhost:3000` 启动。

### 3. 访问反馈表单

打开浏览器访问：`http://localhost:3000`

---

## 📡 API 接口

### 1. 提交反馈

**POST** `/api/feedback`

**请求体**：
```json
{
  "major": "大气科学",
  "requirement": "科研图像色盲友好性检测",
  "suggestion": "希望能增加更多色盲类型模拟"
}
```

**响应**：
```json
{
  "success": true,
  "message": "感谢您的反馈！",
  "data": {
    "id": "FB_1234567890_abc123def",
    "timestamp": "2026-05-22T10:30:00.000Z"
  }
}
```

---

### 2. 获取所有反馈

**GET** `/api/feedback`

**可选参数**：`?major=专业名称`（按专业筛选）

**响应**：
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "id": "FB_1234567890_abc123def",
      "major": "大气科学",
      "requirement": "科研图像色盲友好性检测",
      "suggestion": "希望能增加更多色盲类型模拟",
      "timestamp": "2026-05-22T10:30:00.000Z",
      "userAgent": "Mozilla/5.0...",
      "ip": "::1"
    }
  ]
}
```

---

### 3. 获取反馈统计

**GET** `/api/feedback/stats`

**响应**：
```json
{
  "success": true,
  "data": {
    "total": 10,
    "byMajor": {
      "大气科学": 5,
      "计算机科学": 3,
      "地球科学": 2
    },
    "latestFeedback": { ... }
  }
}
```

---

### 4. 删除反馈

**DELETE** `/api/feedback/:id`

**响应**：
```json
{
  "success": true,
  "message": "反馈已删除"
}
```

---

## 🔧 集成到原项目

### 方法一：替换 main.js 中的 feedback() 函数

将 `frontend-integration.js` 文件中的代码复制到原项目的 `main.js` 文件中，替换原有的 `feedback()` 函数。

### 方法二：使用独立反馈页面

在原项目的 HTML 中添加链接：

```html
<a href="http://localhost:3000" target="_blank">反馈</a>
```

---

## 📁 文件结构

```
反馈系统后端/
├── server.js                 # 后端服务器主文件
├── package.json              # 项目配置文件
├── feedback.html             # 反馈表单页面（测试用）
├── frontend-integration.js   # 前端集成代码
├── README.md                 # 使用说明文档
└── feedback_data.json        # 反馈数据存储文件（自动生成）
```

---

## ⚙️ 配置说明

### 修改端口号

在 `server.js` 中修改：

```javascript
const PORT = 3000;  // 改为你需要的端口
```

### 修改API地址

在前端代码中修改：

```javascript
const API_BASE_URL = 'http://localhost:3000';  // 改为实际服务器地址
```

---

## 🛠️ 开发模式

使用 nodemon 自动重启服务器：

```bash
npm run dev
```

---

## 📊 数据示例

反馈数据存储格式：

```json
[
  {
    "id": "FB_1716367800000_abc123def",
    "major": "大气科学",
    "requirement": "科研图像色盲友好性检测",
    "suggestion": "希望能增加更多色盲类型模拟",
    "timestamp": "2026-05-22T10:30:00.000Z",
    "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)...",
    "ip": "::1"
  }
]
```

---

## 🔒 安全建议

1. **生产环境**建议添加身份验证
2. **限制请求频率**防止恶意提交
3. **定期备份** `feedback_data.json` 文件
4. **敏感信息**不要在反馈中收集密码等敏感信息

---

## 📝 注意事项

1. 确保服务器已启动后再提交反馈
2. 如果遇到跨域问题，检查 CORS 配置
3. 数据文件会自动创建，无需手动创建
4. 建议定期查看和清理反馈数据

---

## 👤 作者

肖雨铮 - 兰州大学信息科学与工程学院
彭小溪 - 兰州大学萃英学院

---

## 📅 更新日志

### v1.0.0 (2026-05-22)
- 初始版本发布
- 实现基础反馈功能
- 支持数据持久化存储
- 提供完整API接口
