<template>
  <div class="cash-log">
    <div class="header">
      <h1>CashLog 财务记录系统</h1>
      <p>管理您的财务记录和报告</p>
    </div>
    
    <!-- 标签页切换 -->
    <el-card class="tabs-card" shadow="hover">
      <el-tabs v-model:activeName="activeTab" @tab-click="handleTabClick">
        <el-tab-pane label="TODO列表" name="todos" />
        <el-tab-pane label="交易记录" name="transactions" />
        <el-tab-pane label="报告列表" name="reports" />
      </el-tabs>
    </el-card>
    
    <!-- 内容区域 -->
    <div class="content">
      <el-tabs v-model:activeName="activeTab" style="display: none;">
        <el-tab-pane name="todos" />
        <el-tab-pane name="transactions" />
        <el-tab-pane name="reports" />
      </el-tabs>
      
      <div v-if="activeTab === 'todos'">
        <TodosList /> 
      </div>
      
      <div v-if="activeTab === 'transactions'">
        <TransactionsList /> 
      </div>
      
      <div v-if="activeTab === 'reports'">
        <ReportsList /> 
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import TodosList from '../components/TodosList.vue'
import TransactionsList from '../components/TransactionsList.vue'
import ReportsList from '../components/ReportsList.vue'

const activeTab = ref('todos')

// 处理标签页点击
const handleTabClick = (tab) => {
  console.log('切换到标签页:', tab.name)
  // 这里可以实现标签页切换时的逻辑，比如重置状态或刷新数据
}
</script>

<style scoped>
.cash-log {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px 20px;
  text-align: center;
}

.header h1 {
  font-size: 36px;
  font-weight: bold;
  margin-bottom: 10px;
}

.header p {
  font-size: 16px;
  opacity: 0.9;
}

.tabs-card {
  margin: 20px auto;
  max-width: 1200px;
  border-radius: 8px;
}

.content {
  max-width: 1200px;
  margin: 0 auto;
  padding-bottom: 40px;
}

@media (max-width: 768px) {
  .header h1 {
    font-size: 28px;
  }
  
  .header p {
    font-size: 14px;
  }
  
  .tabs-card {
    margin: 10px;
  }
  
  .content {
    margin: 0 10px;
  }
}
</style>