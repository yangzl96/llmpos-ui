<template>
  <div class="home-view">
    <h2>Home Page</h2>
    <p>这里是首页视图组件 (HomeView.vue)</p>
    <div class="feature-card">
      <h3>欢迎使用</h3>
      <p>这是一个使用 Less 样式的示例页面</p>
    </div>
  </div>
</template>

<script setup lang="ts">
// HomeView - 首页视图组件
</script>

<style scoped lang="less">
@import "../../styles/variables.less";

.home-view {
  padding: @spacing-lg;
  text-align: center;

  h2 {
    color: @primary-color;
    margin-bottom: @spacing-md;
    font-size: @font-size-xl;
  }

  p {
    color: @text-color-secondary;
    margin-bottom: @spacing-lg;
  }

  .feature-card {
    background: #fff;
    border-radius: @border-radius-lg;
    padding: @spacing-xl;
    box-shadow: @box-shadow-base;
    max-width: 400px;
    margin: 0 auto;

    h3 {
      color: @text-color;
      margin-bottom: @spacing-sm;
      font-size: @font-size-lg;
    }

    p {
      color: @text-color-secondary;
      margin: 0;
      font-size: @font-size-base;
    }
  }
}
</style>
