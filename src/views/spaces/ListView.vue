<template>
  <div class="list-view">
    <h2>Space App List Page</h2>
    <p>这里是应用列表视图组件 (ListView.vue)</p>
    <div class="app-list">
      <div class="app-item" v-for="i in 3" :key="i">
        <h4>应用 {{ i }}</h4>
        <p>应用描述信息</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// ListView - 应用列表视图组件
</script>

<style scoped lang="less">
@import "../../styles/variables.less";

.list-view {
  padding: @spacing-lg;
  text-align: center;

  h2 {
    color: @primary-color;
    margin-bottom: @spacing-md;
    font-size: @font-size-xl;
  }

  > p {
    color: @text-color-secondary;
    margin-bottom: @spacing-lg;
  }

  .app-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: @spacing-md;
    max-width: 800px;
    margin: 0 auto;
  }

  .app-item {
    background: #fff;
    border-radius: @border-radius-base;
    padding: @spacing-lg;
    box-shadow: @box-shadow-base;
    transition: all 0.3s ease;

    &:hover {
      box-shadow: @box-shadow-lg;
      transform: translateY(-2px);
    }

    h4 {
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
