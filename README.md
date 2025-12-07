# Vue3 音乐播放器

一个功能完善、界面精美的纯前端 Vue3 音乐播放器单页应用（SPA）。

## 技术栈

- **Vue 3** - 使用 Composition API 和 `<script setup>` 语法
- **Pinia** - 状态管理
- **Vue Router** - 路由管理
- **Element Plus** - UI 组件库
- **Sass/Scss** - 样式预处理器
- **Vite** - 构建工具

## 功能特性

### 播放器核心功能
- ✅ 播放/暂停控制
- ✅ 上一曲/下一曲切换
- ✅ 进度条控制（点击跳转、拖拽调整）
- ✅ 音量控制（滑块调节、静音切换）
- ✅ 播放模式切换（顺序播放、列表循环、随机播放）
- ✅ 播放列表管理（查看、删除、清空）

### 歌词功能
- ✅ LRC 格式歌词解析
- ✅ 歌词实时高亮滚动
- ✅ 歌词同步显示

### 页面功能
- ✅ 发现页 - 推荐歌单和热门歌曲
- ✅ 歌单详情页 - 展示歌单内所有歌曲
- ✅ 播放器页 - 主要播放界面，集成歌词显示

### 其他特性
- ✅ 响应式设计，适配桌面和移动端
- ✅ 纯前端实现，无需后端 API
- ✅ 模拟数据，使用 setTimeout 模拟异步请求

## 项目结构

```
src/
├── api/
│   └── mockApi.js          # 模拟数据API
├── assets/                 # 静态资源
├── components/             # 可复用组件
│   ├── player/
│   │   ├── Player.vue      # 底部播放控制栏
│   │   ├── ProgressBar.vue # 进度条组件
│   │   └── LyricsPanel.vue # 歌词面板
│   └── song/
│       └── SongList.vue    # 歌曲列表组件
├── mock/
│   └── data.js            # 模拟数据
├── stores/
│   └── player.js           # Pinia Store
├── styles/
│   └── main.scss          # 全局样式
├── views/                  # 页面组件
│   ├── Home.vue            # 发现页
│   ├── Playlist.vue        # 歌单详情页
│   └── PlayerPage.vue      # 播放器页
├── App.vue
├── main.js                 # 入口文件
└── router/
    └── index.js           # 路由配置
```

## 安装和运行

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 使用说明

1. **发现音乐**：在首页浏览推荐歌单和热门歌曲
2. **播放歌曲**：点击歌曲或"播放"按钮开始播放
3. **查看歌单**：点击歌单卡片查看歌单详情
4. **播放列表**：点击播放器右侧的列表图标查看和管理播放列表
5. **查看歌词**：点击播放器左侧的歌曲信息或访问播放器页面查看歌词

## 注意事项

- 所有数据均为前端模拟数据，音频链接为示例链接，实际使用时需要替换为真实的音频资源
- 如需使用本地音频文件，请将文件放置在 `public` 目录下，并更新 `src/mock/data.js` 中的 `audioUrl` 字段

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

MIT


