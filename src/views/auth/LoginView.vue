<template>
  <div class="login-view">
    <h2>Login Page</h2>
    <p>这里是登录页面 (LoginView.vue)</p>
    <div class="login-form">
      <input type="text" placeholder="用户名" />
      <input type="password" placeholder="密码" />
      <button>登录</button>
    </div>
  </div>
</template>

<script setup lang="ts">
// LoginView - 登录页面
</script>

<style scoped lang="less">
@import "../../styles/variables.less";

.login-view {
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

  .login-form {
    background: #fff;
    border-radius: @border-radius-lg;
    padding: @spacing-xl;
    box-shadow: @box-shadow-base;
    max-width: 360px;
    margin: 0 auto;

    input {
      width: 100%;
      padding: @spacing-sm @spacing-md;
      margin-bottom: @spacing-md;
      border: 1px solid @border-color;
      border-radius: @border-radius-sm;
      font-size: @font-size-base;
      box-sizing: border-box;

      &:focus {
        outline: none;
        border-color: @primary-color;
      }
    }

    button {
      width: 100%;
      padding: @spacing-sm @spacing-md;
      background: @primary-color;
      color: #fff;
      border: none;
      border-radius: @border-radius-sm;
      font-size: @font-size-base;
      cursor: pointer;

      &:hover {
        opacity: 0.9;
      }
    }
  }
}
</style>
