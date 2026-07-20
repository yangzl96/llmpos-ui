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
        <div class="flex-1 overflow-y-auto p-4 space-y-4">
          <div v-for="(msg, index) in messages" :key="index" class="flex gap-3">
            <!-- 头像 -->
            <div
              class="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0"
              :class="msg.type === 'user' ? 'bg-blue-500' : 'bg-green-500'"
            >
              {{ msg.type === "user" ? "用" : "AI" }}
            </div>
            <!-- 消息内容 -->
            <div class="flex-1">
              <!-- 用户名 -->
              <div class="text-sm text-gray-600 mb-1">
                {{ msg.type === "user" ? "用户" : "AI助手" }}
              </div>
              <!-- 气泡 -->
              <div
                class="inline-block px-4 py-2 rounded-lg text-sm max-w-[80%]"
                :class="
                  msg.type === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-800'
                "
              >
                {{ msg.content }}
              </div>
            </div>
          </div>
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
                v-model="inputMessage"
                type="text"
                placeholder="请输入消息..."
                class="w-full px-4 py-4 pr-28 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-base"
                @keyup.enter="sendMessage"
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
                  class="p-1.5 text-blue-500 hover:text-blue-600"
                  @click="sendMessage"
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

const route = useRoute();
const appId = route.params.app_id as string;

// 假消息数据
const messages = ref([
  {
    type: "user",
    content: "请介绍一下人工智能的发展历史",
  },
  {
    type: "ai",
    content:
      "人工智能（AI）的发展历史可以追溯到20世纪50年代。1956年，约翰·麦卡锡在达特茅斯会议上首次提出了'人工智能'这个术语，标志着AI学科的正式诞生。",
  },
  {
    type: "user",
    content: "现在的AI技术有哪些应用？",
  },
  {
    type: "ai",
    content:
      "现代AI技术已广泛应用于各个领域：\n1. 自然语言处理（如ChatGPT）\n2. 计算机视觉（如人脸识别）\n3. 自动驾驶\n4. 医疗诊断\n5. 推荐系统",
  },
]);

// 输入框内容
const inputMessage = ref("");

// 发送消息
const sendMessage = () => {
  if (!inputMessage.value.trim()) return;
  messages.value.push({
    type: "user",
    content: inputMessage.value,
  });
  inputMessage.value = "";
  // 模拟AI回复
  setTimeout(() => {
    messages.value.push({
      type: "ai",
      content: "这是一个模拟的AI回复消息。",
    });
  }, 1000);
};

// 清空消息
const clearMessages = () => {
  messages.value = [];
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
</style>
