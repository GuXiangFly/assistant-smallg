# 智能助手前端项目

这是一个仿照ChatGPT界面的智能助手前端项目，使用React + Redux构建。

## 功能特性

-  ChatGPT风格的现代化界面
-  实时聊天对话
-  自动滚动到最新消息
-  支持Enter键发送消息
-  一键清空对话历史
-  响应式设计，支持移动端
-  使用Redux进行状态管理

## 技术栈

- React 19.1.1
- Redux Toolkit
- React Redux
- Axios
- Lucide React (图标库)
- CSS3

## 安装和运行

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm start
```

3. 在浏览器中打开 http://localhost:3000

## 后端配置

应用会向以下URL发送消息：
- 后端API: http://127.0.0.1:8088/sendmessage
- 请求格式: POST
- 请求体: { "message": "用户输入的消息" }

## 项目结构

```
src/
 components/
    ChatInterface.js    # 主聊天组件
    ChatInterface.css   # 聊天界面样式
 store/
    store.js           # Redux store配置
    chatSlice.js       # 聊天状态管理
 App.js                 # 主应用组件
 App.css               # 全局样式
```

## 使用说明

1. 在输入框中输入你的消息
2. 按Enter键或点击发送按钮发送消息
3. 等待AI助手的回复
4. 可以点击清空按钮重置对话历史

## 注意事项

- 确保后端服务正在运行在 http://127.0.0.1:8088
- 如果后端服务不可用，会显示错误提示
- 支持多行文本输入（Shift+Enter换行，Enter发送）