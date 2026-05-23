/**
 * 前端集成代码 - 反馈功能
 * 将此代码集成到原项目的 main.js 中
 */

// 替换原有的 feedback() 函数
function feedback() {
    // 创建模态框
    const modal = document.createElement('div');
    modal.id = 'feedbackModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
    `;

    modal.innerHTML = `
        <div style="
            background: white;
            border-radius: 16px;
            padding: 30px;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        ">
            <h2 style="margin: 0 0 20px 0; color: #333; text-align: center;">用户反馈</h2>
            
            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">
                    您的专业 <span style="color: #e74c3c;">*</span>
                </label>
                <input type="text" id="feedbackMajor" placeholder="例如：大气科学、计算机科学" style="
                    width: 100%;
                    padding: 10px;
                    border: 2px solid #e0e0e0;
                    border-radius: 6px;
                    font-size: 14px;
                ">
            </div>

            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">
                    您的需求 <span style="color: #e74c3c;">*</span>
                </label>
                <textarea id="feedbackRequirement" placeholder="请描述您的需求..." style="
                    width: 100%;
                    padding: 10px;
                    border: 2px solid #e0e0e0;
                    border-radius: 6px;
                    font-size: 14px;
                    min-height: 80px;
                    resize: vertical;
                "></textarea>
            </div>

            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">
                    更改建议 <span style="color: #e74c3c;">*</span>
                </label>
                <textarea id="feedbackSuggestion" placeholder="请提出您的改进建议..." style="
                    width: 100%;
                    padding: 10px;
                    border: 2px solid #e0e0e0;
                    border-radius: 6px;
                    font-size: 14px;
                    min-height: 80px;
                    resize: vertical;
                "></textarea>
            </div>

            <div style="display: flex; gap: 10px;">
                <button id="cancelFeedback" style="
                    flex: 1;
                    padding: 12px;
                    background: #f5f5f5;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 14px;
                ">取消</button>
                <button id="submitFeedback" style="
                    flex: 1;
                    padding: 12px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: 600;
                ">提交</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // 关闭模态框
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });

    document.getElementById('cancelFeedback').addEventListener('click', function() {
        document.body.removeChild(modal);
    });

    // 提交反馈
    document.getElementById('submitFeedback').addEventListener('click', async function() {
        const major = document.getElementById('feedbackMajor').value.trim();
        const requirement = document.getElementById('feedbackRequirement').value.trim();
        const suggestion = document.getElementById('feedbackSuggestion').value.trim();

        if (!major || !requirement || !suggestion) {
            alert('请填写所有必填字段！');
            return;
        }

        const submitBtn = this;
        submitBtn.disabled = true;
        submitBtn.textContent = '提交中...';

        try {
            // API地址（根据实际情况修改）
            const API_URL = 'http://localhost:3000/api/feedback';

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ major, requirement, suggestion })
            });

            const result = await response.json();

            if (result.success) {
                alert('感谢您的反馈！');
                document.body.removeChild(modal);
            } else {
                alert('提交失败：' + result.message);
            }
        } catch (error) {
            console.error('提交反馈失败:', error);
            alert('提交失败，请检查服务器是否启动！\n\n错误: ' + error.message);
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = '提交';
        }
    });
}
