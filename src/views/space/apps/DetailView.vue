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
    <div class="flex flex-1 border-b border-gray-200 overflow-hidden">
      <!-- 左边：应用编排区域（60%）- 内部再分两列 -->
      <div class="w-[60%] border-r border-gray-200 flex">
        <!-- 人设与回复逻辑 -->
        <div class="flex-1 p-6 bg-white overflow-auto border-r border-gray-200">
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
        <!-- 应用能力 -->
        <div class="flex-1 p-6 bg-white overflow-auto">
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
      <!-- 右边：调试预览区域（40%）- 聊天界面 -->
      <div class="flex-1 bg-white flex flex-col">
        <!-- 消息列表（可滚动） -->
        <div class="flex-1 overflow-y-auto p-4 relative">
          <!-- 空状态 -->
          <transition name="fade" mode="out-in">
            <div
              v-if="messages.length === 0"
              class="absolute inset-0 flex flex-col items-center justify-center"
            >
              <div
                class="w-20 h-20 mb-4 text-gray-300"
                style="color: cornflowerblue"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="w-full h-full"
                >
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
                  />
                </svg>
              </div>
              <p class="text-lg font-medium text-gray-600">ChatGpt聊天机器人</p>
            </div>
            <!-- 消息列表 -->
            <div v-else class="space-y-4">
              <div
                v-for="(msg, index) in messages"
                :key="index"
                class="flex gap-3"
              >
                <!-- 头像 -->
                <div
                  class="w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0"
                  :class="msg.role === 'human' ? 'bg-blue-500' : 'bg-green-500'"
                >
                  <!-- 用户图标 -->
                  <svg
                    v-if="msg.role === 'human'"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="w-6 h-6"
                  >
                    <path
                      d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                    />
                  </svg>
                  <!-- AI 图标 -->
                  <svg
                    v-else
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="w-6 h-6"
                  >
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
                    />
                  </svg>
                </div>
                <!-- 消息内容 -->
                <div class="flex-1">
                  <!-- 用户名 -->
                  <div class="text-sm text-gray-600 mb-1">
                    {{ msg.role === "human" ? "用户" : "AI助手" }}
                  </div>
                  <!-- 气泡 -->
                  <div
                    class="inline-block px-4 py-2 rounded-lg text-sm max-w-[80%]"
                    :class="
                      msg.role === 'human'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-800'
                    "
                  >
                    <template v-if="msg.content">
                      {{ msg.content }}
                    </template>
                    <template v-else>
                      <div class="flex items-center gap-1 min-h-[22px]">
                        <span
                          class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        ></span>
                        <span
                          class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style="animation-delay: 0.1s"
                        ></span>
                        <span
                          class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style="animation-delay: 0.2s"
                        ></span>
                      </div>
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </transition>
        </div>

        <!-- 底部输入框（固定） -->
        <div class="p-6 bg-white">
          <div class="flex gap-4 items-center">
            <!-- 清空按钮（仅图标） -->
            <button
              class="p-2 text-gray-600 hover:text-gray-800 flex items-center justify-center"
              @click="clearMessages"
            >
              <icon-delete :size="24" />
            </button>
            <!-- 输入框 -->
            <div class="flex-1 relative">
              <input
                v-model="query"
                type="text"
                placeholder="请输入消息..."
                class="w-full px-4 py-4 pr-28 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-base"
                :disabled="loading"
                @keyup.enter="handleSend"
              />
              <!-- 右侧图标 -->
              <div
                class="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-3"
              >
                <button
                  class="p-1.5 text-gray-400 hover:text-gray-600"
                  @click="addAttachment"
                >
                  <icon-plus :size="22" />
                </button>
                <button
                  class="p-1.5 hover:text-blue-600"
                  :class="query.trim() ? 'text-blue-500' : 'text-gray-300'"
                  :disabled="loading || !query.trim()"
                  @click="handleSend"
                >
                  <icon-send :size="22" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRoute } from "vue-router";
import { IconDelete, IconPlus, IconSend } from "@arco-design/web-vue/es/icon";
import { debugApp } from "../../../api/app";
import type { BaseResponse } from "../../../base/types";

const route = useRoute();
const appId = route.params.app_id as string;

// 消息类型定义
interface Message {
  role: "human" | "ai";
  content: string;
}

// 响应式数据
const messages = ref<Message[]>([]);
const query = ref("");
const loading = ref(false);

// 处理发送消息
const handleSend = async () => {
  // 校验：非空、非 loading
  if (!query.value.trim() || loading.value) return;

  const userContent = query.value.trim();

  // 添加用户消息
  messages.value.push({
    role: "human",
    content: userContent,
  });

  // 清空输入框
  query.value = "";

  // 添加 AI 占位消息（显示 loading）
  messages.value.push({
    role: "ai",
    content: "",
  });

  // 设置 loading
  loading.value = true;

  try {
    // 调用接口
    const res: BaseResponse<{ content: string }> = await debugApp({
      appId,
      query: userContent,
    });

    // 更新 AI 消息
    const lastIndex = messages.value.length - 1;
    messages.value[lastIndex].content = res.data.content;
  } catch (error) {
    // 发生错误，移除 loading 消息
    messages.value.pop();
    console.error("发送消息失败:", error);
  } finally {
    loading.value = false;
  }
};

// 清空消息
const clearMessages = () => {
  messages.value = [];
  query.value = "";
};

// 添加附件（模拟）
const addAttachment = () => {
  console.log("添加附件");
};
</script>

<style scoped>
/* 额外的样式调整 */
.detail-view {
  min-height: calc(100vh - 72px);
}

/* 淡入淡出动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
