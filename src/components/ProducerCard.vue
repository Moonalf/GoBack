<template>
  <div class="producer_card">
    <img
      :src="prefix + (producer.avatar !== '' ? producer.avatar : 'members/default_member.webp')"
      alt=""
    />
    <div class="name_wrap">
      <div class="producer_character">{{ producer.character }}</div>
      <div class="producer_name">{{ producer.name }}</div>
    </div>
    <div class="word_wrap" v-if="producer.word">
      <div class="carrot_up"></div>
      <div class="producer_word">{{ producer.word }}</div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const prefix = import.meta.env.BASE_URL
const props = defineProps<{
  producer: any
}>()
</script>

<style lang="less" scoped>
.producer_card {
  position: relative;

  &:hover {
    .word_wrap {
      opacity: 1;
    }
  }

  img {
    display: block; /* 消除行内图片基线下方的字体空隙，保证卡片严格 3:4 */
    width: 100%;
    aspect-ratio: 3 / 4;
    object-fit: cover;
  }
  .name_wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 1) 100%);

    .producer_character {
      font-size: 0.2rem;
      color: wheat;
      border-bottom: wheat 0.02rem solid;
    }

    .producer_name {
      margin-bottom: 0.1rem;
      font-size: 0.16rem;
      color: wheat;
    }
  }

  .word_wrap {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    position: absolute;
    top: 70%;
    left: -10%;
    width: 120%;
    opacity: 0;
    z-index: 1;

    .carrot_up {
      width: 0.2rem;
      height: 0.1rem;
      margin-left: 0.2rem;
      clip-path: polygon(0 100%, 50% 0, 100% 100%);
      background-color: #ffffff;
    }
    .producer_word {
      box-sizing: border-box;
      width: 100%;
      margin-top: -1px;
      color: var(--text-on-surface);
      background-color: #ffffff;
      border-radius: 0.1rem;
      font-size: 0.16rem;
      padding: 0.1rem;
      text-align: justify;
    }
  }
}

/* 浅色主题：遮罩改用品牌色渐变，避免白底页面上的黑色块 */
[data-theme='light'] .producer_card {
  .name_wrap {
    background: linear-gradient(180deg, rgba(0, 83, 117, 0) 50%, rgba(0, 83, 117, 0.85) 100%);

    .producer_character {
      color: var(--text-on-brand);
      border-bottom-color: var(--text-on-brand);
    }

    .producer_name {
      color: var(--text-on-brand);
    }
  }
}
</style>
