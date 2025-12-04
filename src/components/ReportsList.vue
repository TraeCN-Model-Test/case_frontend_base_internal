<template>
  <div class="reports-list">
    <h2>报告列表</h2>
    
    <!-- 筛选条件 -->
    <el-card class="filters-card" shadow="hover">
      <el-form :inline="true" :model="filters" @submit.prevent="fetchData">
        <el-form-item label="报告类型">
          <el-select v-model="filters.type" placeholder="选择报告类型" clearable>
            <el-option v-for="type in reportsStore.reportTypes" :key="type" :label="type" :value="type" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="日期范围">
          <el-date-picker v-model="filters.dateFrom" type="date" placeholder="开始日期" clearable />
          <span style="margin: 0 5px">-</span>
          <el-date-picker v-model="filters.dateTo" type="date" placeholder="结束日期" clearable />
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="fetchData">查询</el-button>
          <el-button @click="resetFilters">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    
    <!-- 报告列表 -->
    <el-card class="list-card" shadow="hover">
      <el-table 
        v-loading="reportsStore.loading" 
        :data="reportsStore.reports" 
        style="width: 100%"
        empty-text="暂无数据"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="type" label="报告类型" width="120">
          <template #default="{ row }">
            <el-tag type="primary">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="description" label="描述" />
        <el-table-column prop="date" label="日期" width="150" />
        <el-table-column prop="createdAt" label="创建时间" width="180" />
        <el-table-column prop="updatedAt" label="更新时间" width="180" />
        <el-table-column label="操作" width="120">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="viewReport(row.id)">
              查看
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination">
        <el-pagination 
          v-model:current-page="reportsStore.pagination.page" 
          v-model:page-size="reportsStore.pagination.size" 
          :page-sizes="[10, 20, 50, 100]" 
          :total="reportsStore.pagination.total" 
          layout="total, sizes, prev, pager, next, jumper" 
          @size-change="handleSizeChange" 
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
    
    <!-- 错误信息 -->
    <el-alert 
      v-if="reportsStore.error" 
      type="error" 
      :title="reportsStore.error" 
      show-icon 
      class="error-alert"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useReportsStore } from '../store/reportsStore'
import { ElMessage } from 'element-plus'

const reportsStore = useReportsStore()
const filters = ref({
  type: '',
  dateFrom: '',
  dateTo: '',
})

// 页面加载时获取数据
onMounted(() => {
  fetchData()
})

// 获取数据
const fetchData = () => {
  reportsStore.setFilters(filters.value)
  reportsStore.fetchReports()
}

// 重置筛选条件
const resetFilters = () => {
  filters.value = {
    type: '',
    dateFrom: '',
    dateTo: '',
  }
  fetchData()
}

// 处理分页大小变化
const handleSizeChange = (size) => {
  reportsStore.setPagination({ size })
  reportsStore.fetchReports()
}

// 处理当前页码变化
const handleCurrentChange = (page) => {
  reportsStore.setPagination({ page })
  reportsStore.fetchReports()
}

// 查看报告
const viewReport = (id) => {
  ElMessage.info(`查看报告 ID: ${id}`)
  // 这里可以实现查看报告的逻辑，比如打开弹窗或跳转到报告详情页
}
</script>

<style scoped>
.reports-list {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.filters-card,
.list-card {
  margin-bottom: 20px;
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