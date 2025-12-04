<template>
  <div class="todos-list">
    <h2>TODO列表</h2>
    
    <!-- 筛选条件 -->
    <el-card class="filters-card" shadow="hover">
      <el-form :inline="true" :model="filters" @submit.prevent="fetchData">
        <el-form-item label="标题">
          <el-input v-model="filters.title" placeholder="输入标题" clearable />
        </el-form-item>
        
        <el-form-item label="完成状态">
          <el-select v-model="filters.completed" placeholder="选择完成状态" clearable>
            <el-option label="已完成" value="true" />
            <el-option label="未完成" value="false" />
          </el-select>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="fetchData">查询</el-button>
          <el-button @click="resetFilters">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    
    <!-- 统计信息 -->
    <el-card class="stats-card" shadow="hover">
      <el-row :gutter="20">
        <el-col :span="6">
          <div class="stat-item">
            <span class="stat-label">总计</span>
            <span class="stat-value">{{ todosStore.pagination.total }}</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-item">
            <span class="stat-label">已完成</span>
            <span class="stat-value">{{ todosStore.completedTodosCount }}</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-item">
            <span class="stat-label">未完成</span>
            <span class="stat-value">{{ todosStore.pendingTodosCount }}</span>
          </div>
        </el-col>
      </el-row>
    </el-card>
    
    <!-- TODO列表 -->
    <el-card class="list-card" shadow="hover">
      <el-table 
        v-loading="todosStore.loading" 
        :data="todosStore.todos || []" 
        style="width: 100%"
        empty-text="暂无数据"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="completed" label="完成状态" width="120">
          <template #default="scope">
            <el-tag :type="scope && scope.row && scope.row.completed ? 'success' : 'danger'">
              {{ scope && scope.row && scope.row.completed ? '已完成' : '未完成' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" width="180" />
        <el-table-column prop="updatedAt" label="更新时间" width="180" />
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination">
        <el-pagination 
          v-model:current-page="todosStore.pagination.page" 
          v-model:page-size="todosStore.pagination.size" 
          :page-sizes="[10, 20, 50, 100]" 
          :total="todosStore.pagination.total" 
          layout="total, sizes, prev, pager, next, jumper" 
          @size-change="handleSizeChange" 
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
    
    <!-- 错误信息 -->
    <el-alert 
      v-if="todosStore.error" 
      type="error" 
      :title="todosStore.error" 
      show-icon 
      class="error-alert"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useTodosStore } from '../store/todosStore'

const todosStore = useTodosStore()
const filters = ref({
  title: '',
  completed: null,
})

// 页面加载时获取数据
onMounted(() => {
  fetchData()
})

// 获取数据
const fetchData = () => {
  todosStore.setFilters(filters.value)
  todosStore.fetchTodos()
}

// 重置筛选条件
const resetFilters = () => {
  filters.value = {
    title: '',
    completed: null,
  }
  fetchData()
}

// 处理分页大小变化
const handleSizeChange = (size) => {
  todosStore.setPagination({ size })
  todosStore.fetchTodos()
}

// 处理当前页码变化
const handleCurrentChange = (page) => {
  todosStore.setPagination({ page })
  todosStore.fetchTodos()
}
</script>

<style scoped>
.todos-list {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.filters-card,
.stats-card,
.list-card {
  margin-bottom: 20px;
}

.stats-card .stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
}

.stats-card .stat-label {
  font-size: 14px;
  color: #606266;
  margin-bottom: 5px;
}

.stats-card .stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #409eff;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.error-alert {
  margin-bottom: 20px;
}
</style>