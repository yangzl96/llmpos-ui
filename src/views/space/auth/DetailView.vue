<template>
  <div class="detail-view h-full flex flex-col bg-white">
    <!-- 1. 顶部导航通栏 72px，浅灰色背景 -->
    <header
      class="h-[72px] bg-gray-100 border-b border-gray-200 flex items-center px-6"
    >
      <div class="flex items-center gap-2">
        <span class="text-gray-600">App ID:</span>
        <span class="font-mono text-sm bg-gray-200 px-2 py-1 rounded">{{
          appId
        }}</span>
      </div>
    </header>

    <!-- 2. 第二行：宽度撑满，左边标题60%，右边标题自适应，带阴影 -->
    <div class="flex w-full shadow-md border-b border-gray-200">
      <!-- 左边：应用编排 60% -->
      <div class="w-[60%] px-6 py-4 border-r border-gray-200 bg-white">
        <h2 class="text-lg font-semibold text-gray-800">应用编排</h2>
      </div>
      <!-- 右边：调试预览 自适应 -->
      <div class="flex-1 px-6 py-4 bg-white">
        <h2 class="text-lg font-semibold text-gray-800">调试预览</h2>
      </div>
    </div>

    <!-- 3. 下面左右布局，带边框 -->
    <div class="flex flex-1 border-b border-gray-200">
      <!-- 左边：人设与回复逻辑 -->
      <div class="w-[60%] border-r border-gray-200 p-6 bg-white overflow-auto">
        <div class="h-full border border-gray-200 rounded-lg p-4">
          <h3 class="text-md font-medium text-gray-700 mb-4">人设与回复逻辑</h3>
          <div class="text-gray-500 text-sm">
            <p>这里是人设与回复逻辑配置区域</p>
            <p class="mt-2">可以配置：</p>
            <ul class="list-disc list-inside mt-2 space-y-1">
              <li>角色设定</li>
              <li>回复风格</li>
              <li>知识库</li>
            </ul>
          </div>
        </div>
      </div>
      <!-- 右边：应用能力 -->
      <div class="flex-1 p-6 bg-white overflow-auto">
        <div class="h-full border border-gray-200 rounded-lg p-4">
          <h3 class="text-md font-medium text-gray-700 mb-4">应用能力</h3>
          <div class="text-gray-500 text-sm">
            <p>这里是应用能力配置区域</p>
            <p class="mt-2">可以配置：</p>
            <ul class="list-disc list-inside mt-2 space-y-1">
              <li>工具调用</li>
              <li>API 集成</li>
              <li>工作流</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();
const appId = route.params.app_id as string;
</script>

<style scoped>
/* 额外的样式调整 */
.detail-view {
  min-height: calc(100vh - 72px);
}
</style>
