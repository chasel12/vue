# 静态资源清单

## ✅ 已完成
- [x] 创建目录结构
- [x] 更新数据文件路径为本地路径
- [x] 创建说明文档

## 📋 需要添加的资源文件

### 🎵 音频文件（6个）- 放入 `public/audio/` 目录

- [ ] `song1.mp3` - 夜曲（215秒）
- [ ] `song2.mp3` - 青花瓷（239秒）
- [ ] `song3.mp3` - 稻香（220秒）
- [ ] `song4.mp3` - 告白气球（215秒）
- [ ] `song5.mp3` - 七里香（299秒）
- [ ] `song6.mp3` - 简单爱（268秒）

### 🖼️ 专辑封面（6个）- 放入 `public/images/covers/` 目录

- [ ] `cover1.jpg` - 夜曲封面（十一月的萧邦）
- [ ] `cover2.jpg` - 青花瓷封面（我很忙）
- [ ] `cover3.jpg` - 稻香封面（魔杰座）
- [ ] `cover4.jpg` - 告白气球封面（周杰伦的床边故事）
- [ ] `cover5.jpg` - 七里香封面（七里香）
- [ ] `cover6.jpg` - 简单爱封面（范特西）

### 📚 歌单封面（3个）- 放入 `public/images/playlists/` 目录

- [ ] `playlist1.jpg` - 周杰伦精选歌单封面
- [ ] `playlist2.jpg` - 热门推荐歌单封面
- [ ] `playlist3.jpg` - 经典老歌歌单封面

## 📝 使用说明

1. **添加文件**：将对应的文件放入相应的目录
2. **文件名**：确保文件名与上述列表完全一致
3. **文件格式**：
   - 音频：.mp3（推荐）、.wav、.ogg
   - 图片：.jpg（推荐）、.png、.webp
4. **文件大小**：建议图片不超过 500KB，音频文件根据质量调整

## 🔍 验证方法

添加文件后，可以在浏览器中直接访问测试：
- 音频：`http://localhost:3000/audio/song1.mp3`
- 封面：`http://localhost:3000/images/covers/cover1.jpg`
- 歌单：`http://localhost:3000/images/playlists/playlist1.jpg`

如果能正常访问，说明路径配置正确！

## 💡 临时方案

如果没有实际文件，可以：
1. 使用占位图片服务（修改 `src/mock/data.js`）：
   ```javascript
   coverUrl: 'https://via.placeholder.com/300',
   ```
2. 使用在线音频测试文件
3. 暂时保持网络 URL（但需要网络连接）

