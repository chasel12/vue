# 静态资源目录

此目录用于存放项目的静态资源文件。

## 目录结构

```
public/
├── audio/              # 音频文件目录
│   ├── song1.mp3      # 夜曲
│   ├── song2.mp3      # 青花瓷
│   ├── song3.mp3      # 稻香
│   ├── song4.mp3      # 告白气球
│   ├── song5.mp3      # 七里香
│   └── song6.mp3      # 简单爱
└── images/            # 图片文件目录
    ├── covers/        # 专辑封面
    │   ├── cover1.jpg
    │   ├── cover2.jpg
    │   ├── cover3.jpg
    │   ├── cover4.jpg
    │   ├── cover5.jpg
    │   └── cover6.jpg
    └── playlists/     # 歌单封面
        ├── playlist1.jpg
        ├── playlist2.jpg
        └── playlist3.jpg
```

## 需要的资源文件

### 音频文件（6个）
- `audio/song1.mp3` - 夜曲
- `audio/song2.mp3` - 青花瓷
- `audio/song3.mp3` - 稻香
- `audio/song4.mp3` - 告白气球
- `audio/song5.mp3` - 七里香
- `audio/song6.mp3` - 简单爱

### 专辑封面（6个）
- `images/covers/cover1.jpg` - 夜曲封面
- `images/covers/cover2.jpg` - 青花瓷封面
- `images/covers/cover3.jpg` - 稻香封面
- `images/covers/cover4.jpg` - 告白气球封面
- `images/covers/cover5.jpg` - 七里香封面
- `images/covers/cover6.jpg` - 简单爱封面

### 歌单封面（3个）
- `images/playlists/playlist1.jpg` - 周杰伦精选
- `images/playlists/playlist2.jpg` - 热门推荐
- `images/playlists/playlist3.jpg` - 经典老歌

## 使用说明

1. 将音频文件放入 `audio/` 目录
2. 将专辑封面放入 `images/covers/` 目录
3. 将歌单封面放入 `images/playlists/` 目录
4. 确保文件名与上述列表一致，或修改 `src/mock/data.js` 中的路径

## 注意事项

- 所有路径已在 `src/mock/data.js` 中配置为本地路径（以 `/` 开头）
- 文件格式建议：
  - 音频：.mp3（兼容性最好）
  - 图片：.jpg 或 .png
- 文件名使用英文和数字，避免中文和特殊字符
- 图片建议尺寸：300x300 或 500x500 像素

## 临时方案

如果没有实际的音频和图片文件，可以：
1. 使用占位图片服务（如 `https://via.placeholder.com/300`）
2. 使用在线音频测试文件
3. 或者暂时保持网络 URL（在 `src/mock/data.js` 中）

