<template>
  <div class="default-layout">
    <!-- 这里是 DefaultLayout 布局组件 -->
    <header class="layout-header">
      <h1>Default Layout Header</h1>
      <nav>
        <router-link to="/">Home</router-link>
        <router-link to="/space/app">Space App</router-link>
      </nav>
    </header>
    <main class="layout-main">
      <router-view />
    </main>
    <footer class="layout-footer">
      <p>Default Layout Footer</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
// DefaultLayout 布局组件
</script>

<style scoped lang="less">
@import "../styles/variables.less";

.default-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: @bg-color;
}

.layout-header {
  padding: @spacing-md;
  background: #fff;
  border-bottom: 1px solid @border-color;
  box-shadow: @box-shadow-base;

  h1 {
    color: @primary-color;
    font-size: @font-size-xl;
    margin: 0 0 @spacing-sm;
  }

  nav {
    margin-top: @spacing-sm;
  }

  a {
    margin-right: @spacing-md;
    color: @text-color;
    text-decoration: none;
    font-size: @font-size-base;

    &:hover {
      color: @primary-color;
    }
  }

  a.router-link-active {
    color: @primary-color;
    font-weight: bold;
  }
}

.layout-main {
  flex: 1;
  padding: @spacing-lg;
}

.layout-footer {
  padding: @spacing-md;
  background: #fff;
  border-top: 1px solid @border-color;
  text-align: center;
  color: @text-color-secondary;
  font-size: @font-size-sm;
}
</style>
