/**
 * 科研图像色盲友好性检测系统 - 反馈功能后端
 * 作者：彭小溪
 * 功能：接收用户反馈，存储到本地JSON文件
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// 中间件配置
app.use(cors()); // 允许跨域请求
app.use(bodyParser.json()); // 解析JSON请求体
app.use(bodyParser.urlencoded({ extended: true })); // 解析URL编码的请求体

// 反馈数据存储文件路径
const FEEDBACK_FILE = path.join(__dirname, 'feedback_data.json');

/**
 * 初始化反馈数据文件
 * 如果文件不存在，创建一个空数组
 */
function initFeedbackFile() {
    if (!fs.existsSync(FEEDBACK_FILE)) {
        fs.writeFileSync(FEEDBACK_FILE, JSON.stringify([], null, 2), 'utf8');
        console.log('✓ 反馈数据文件已创建: feedback_data.json');
    }
}

/**
 * 读取反馈数据
 * @returns {Array} 反馈数据数组
 */
function readFeedbackData() {
    try {
        const data = fs.readFileSync(FEEDBACK_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('读取反馈数据失败:', error.message);
        return [];
    }
}

/**
 * 保存反馈数据
 * @param {Array} data - 反馈数据数组
 */
function saveFeedbackData(data) {
    try {
        fs.writeFileSync(FEEDBACK_FILE, JSON.stringify(data, null, 2), 'utf8');
        console.log('✓ 反馈数据已保存');
    } catch (error) {
        console.error('保存反馈数据失败:', error.message);
        throw error;
    }
}

/**
 * 生成唯一ID
 * @returns {string} 唯一ID
 */
function generateId() {
    return `FB_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// ==================== API 路由 ====================

/**
 * POST /api/feedback
 * 提交反馈
 * 请求体: { major: string, requirement: string, suggestion: string }
 */
app.post('/api/feedback', (req, res) => {
    console.log('\n========== 收到反馈请求 ==========');
    console.log('请求体:', req.body);

    const { major, requirement, suggestion } = req.body;

    // 验证必填字段
    if (!major || !requirement || !suggestion) {
        return res.status(400).json({
            success: false,
            message: '请填写所有必填字段（专业、需求、更改建议）'
        });
    }

    // 创建反馈对象
    const feedback = {
        id: generateId(),
        major: major.trim(),
        requirement: requirement.trim(),
        suggestion: suggestion.trim(),
        timestamp: new Date().toISOString(),
        userAgent: req.headers['user-agent'] || 'Unknown',
        ip: req.ip || req.connection.remoteAddress || 'Unknown'
    };

    // 读取现有数据
    const feedbackData = readFeedbackData();

    // 添加新反馈
    feedbackData.push(feedback);

    // 保存数据
    try {
        saveFeedbackData(feedbackData);
        
        console.log('✓ 反馈已成功保存');
        console.log('反馈ID:', feedback.id);
        console.log('专业:', feedback.major);
        console.log('需求:', feedback.requirement);
        console.log('建议:', feedback.suggestion);
        console.log('=====================================\n');

        res.status(201).json({
            success: true,
            message: '感谢您的反馈！',
            data: {
                id: feedback.id,
                timestamp: feedback.timestamp
            }
        });
    } catch (error) {
        console.error('保存反馈失败:', error);
        res.status(500).json({
            success: false,
            message: '保存反馈失败，请稍后重试'
        });
    }
});

/**
 * GET /api/feedback
 * 获取所有反馈
 * 可选查询参数: ?major=专业名称
 */
app.get('/api/feedback', (req, res) => {
    const { major } = req.query;
    let feedbackData = readFeedbackData();

    // 按专业筛选
    if (major) {
        feedbackData = feedbackData.filter(item => 
            item.major.includes(major)
        );
    }

    res.json({
        success: true,
        count: feedbackData.length,
        data: feedbackData
    });
});

/**
 * GET /api/feedback/stats
 * 获取反馈统计信息
 */
app.get('/api/feedback/stats', (req, res) => {
    const feedbackData = readFeedbackData();

    // 按专业统计
    const majorStats = {};
    feedbackData.forEach(item => {
        if (majorStats[item.major]) {
            majorStats[item.major]++;
        } else {
            majorStats[item.major] = 1;
        }
    });

    res.json({
        success: true,
        data: {
            total: feedbackData.length,
            byMajor: majorStats,
            latestFeedback: feedbackData.length > 0 ? feedbackData[feedbackData.length - 1] : null
        }
    });
});

/**
 * DELETE /api/feedback/:id
 * 删除指定反馈（管理员功能）
 */
app.delete('/api/feedback/:id', (req, res) => {
    const { id } = req.params;
    let feedbackData = readFeedbackData();
    
    const index = feedbackData.findIndex(item => item.id === id);
    
    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: '未找到该反馈'
        });
    }

    feedbackData.splice(index, 1);
    saveFeedbackData(feedbackData);

    res.json({
        success: true,
        message: '反馈已删除'
    });
});

// ==================== 静态文件服务 ====================

// 提供反馈表单页面（测试用）
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'feedback.html'));
});

// ==================== 错误处理 ====================

// 404处理
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: '接口不存在'
    });
});

// 全局错误处理
app.use((err, req, res, next) => {
    console.error('服务器错误:', err);
    res.status(500).json({
        success: false,
        message: '服务器内部错误'
    });
});

// ==================== 启动服务器 ====================

// 初始化反馈数据文件
initFeedbackFile();

// 启动服务器
app.listen(PORT, () => {
    console.log('\n========================================');
    console.log('  科研图像色盲友好性检测系统 - 反馈后端');
    console.log('========================================');
    console.log(`✓ 服务器已启动`);
    console.log(`✓ 端口: ${PORT}`);
    console.log(`✓ 访问地址: http://localhost:${PORT}`);
    console.log(`✓ 反馈API: http://localhost:${PORT}/api/feedback`);
    console.log(`✓ 统计API: http://localhost:${PORT}/api/feedback/stats`);
    console.log(`✓ 数据文件: ${FEEDBACK_FILE}`);
    console.log('========================================\n');
});

// 优雅关闭
process.on('SIGINT', () => {
    console.log('\n正在关闭服务器...');
    process.exit(0);
});
