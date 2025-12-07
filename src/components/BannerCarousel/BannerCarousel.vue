<template>
    <div class="banner-carousel">
  <el-carousel 
        :interval="4000" 
        height="500px" 
        indicator-position="outside"
        arrow="always"
        autoplay
      >
        <el-carousel-item v-for="banner in banners" :key="banner.id">
          <div class="banner-item" @click="handleBannerClick(banner)">
            <img :src="banner.image" :alt="banner.title" class="banner-image" />
            <div class="banner-content">
              <h3 class="banner-title">{{ banner.title }}</h3>
              <p class="banner-desc">{{ banner.description }}</p>
              <span class="banner-tag" v-if="banner.tag">{{ banner.tag }}</span>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  
  // 轮播图数据
  const router = useRouter()
  const banners = ref([
    {
      id: 1,
      image: '/images/banner/banner1.jpg',
      title: '开麦人首公排名即将揭晓',
      description: '烎组合奇袭引爆现场 开麦试炼官前来踢馆 本周六晚20:20',
      tag: 'NEW',
      link: '/playlist/1'
    },
    {
      id: 2,
      title: 'THE VOICE POWER 开麦吧 第五期',
      description: '节目音频上线网易云',
      image: '/images/banner/banner2.jpg',
      tag: 'HOT',
      link: '/playlist/2'
    },
    {
      id: 3,
      title: '热门歌曲推荐',
      description: '最新最热的音乐都在这里',
      image: '/images/banner/banner3.jpg',
      link: '/playlist/3'
    }
  ])
  
  const handleBannerClick = (banner) => {
    if (banner.link) {
      router.push(banner.link)
    }
  }
  </script>
  
  <style lang="scss" scoped>
  .banner-carousel {
    margin: 20px 0;

    .banner-item {
      position: relative;
      height: 100%;
      cursor: pointer;
      
      .banner-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 8px;
      }
      
      .banner-content {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: linear-gradient(transparent, rgba(0,0,0,0.8));
        color: white;
        padding: 20px;
        
        .banner-title {
          font-size: 24px;
          margin: 0 0 8px 0;
          font-weight: bold;
        }
        
        .banner-desc {
          font-size: 14px;
          margin: 0;
          opacity: 0.9;
        }
        
        .banner-tag {
          position: absolute;
          top: -30px;
          right: 20px;
          background: #ff3a3a;
          color: white;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 12px;
        }
      }
    }
    
    // 自定义Element Plus轮播图样式
    :deep(.el-carousel__arrow) {
      background: rgba(255, 255, 255, 0.3);
      color: #fff;
      
      &:hover {
        background: rgba(255, 255, 255, 0.5);
      }
    }
    
    :deep(.el-carousel__indicator) {
      padding: 8px 4px;
      
      .el-carousel__button {
        width: 20px;
        height: 4px;
        border-radius: 2px;
      }
    }
  }
  </style>
