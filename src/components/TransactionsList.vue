<template>
  <div class="transactions-list">
    <h2>交易记录</h2>
    
    <!-- 筛选条件 -->
    <el-card class="filters-card" shadow="hover">
      <el-form :inline="true" :model="filters" @submit.prevent="fetchData">
        <el-form-item label="交易类型">
          <el-select v-model="filters.type" placeholder="选择交易类型" clearable>
            <el-option label="收入" value="income" />
            <el-option label="支出" value="expense" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="金额范围">
          <el-input v-model="filters.amountMin" placeholder="最小金额" style="width: 100px" clearable />
          <span style="margin: 0 5px">-</span>
          <el-input v-model="filters.amountMax" placeholder="最大金额" style="width: 100px" clearable />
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
    
    <!-- 统计信息 -->
    <el-card class="stats-card" shadow="hover">
      <el-row :gutter="20">
        <el-col :span="6">
          <div class="stat-item">
            <span class="stat-label">总计</span>
            <span class="stat-value">{{ transactionsStore.pagination.total }}</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-item">
            <span class="stat-label">收入</span>
            <span class="stat-value income">{{ (transactionsStore.incomeTotal || 0).toFixed(2) }}</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-item">
            <span class="stat-label">支出</span>
            <span class="stat-value expense">{{ (transactionsStore.expenseTotal || 0).toFixed(2) }}</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-item">
            <span class="stat-label">净收入</span>
            <span class="stat-value net" :class="{ positive: (transactionsStore.netIncome || 0) >= 0, negative: (transactionsStore.netIncome || 0) < 0 }">
              {{ (transactionsStore.netIncome || 0).toFixed(2) }}
            </span>
          </div>
        </el-col>
      </el-row>
    </el-card>
    
    <!-- 交易记录列表 -->
    <el-card class="list-card" shadow="hover">
      <el-table 
        v-loading="transactionsStore.loading" 
        :data="transactionsStore.transactions || []" 
        style="width: 100%"
        empty-text="暂无数据"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="type" label="交易类型" width="100">
          <template #default="{ row }">
            <el-tag :type="(row || {}).type === 'income' ? 'success' : 'danger'">
              {{ (row || {}).type === 'income' ? '收入' : '支出' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="amount" label="金额" width="120">
          <template #default="{ row }">
            <span :class="{ 'text-success': (row || {}).type === 'income', 'text-danger': (row || {}).type === 'expense' }">
              {{ (row || {}).type === 'income' ? '+' : '-' }}{{ ((row || {}).amount || 0).toFixed(2) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="描述" />
        <el-table-column prop="date" label="日期" width="150" />
        <el-table-column prop="createdAt" label="创建时间" width="180" />
        <el-table-column prop="updatedAt" label="更新时间" width="180" />
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination">
        <el-pagination 
          v-model:current-page="transactionsStore.pagination.page" 
          v-model:page-size="transactionsStore.pagination.size" 
          :page-sizes="[10, 20, 50, 100]" 
          :total="transactionsStore.pagination.total" 
          layout="total, sizes, prev, pager, next, jumper" 
          @size-change="handleSizeChange" 
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
    
    <!-- 错误信息 -->
    <el-alert 
      v-if="transactionsStore.error" 
      type="error" 
      :title="transactionsStore.error" 
      show-icon 
      class="error-alert"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useTransactionsStore } from '../store/transactionsStore'

const transactionsStore = useTransactionsStore()
const filters = ref({
  type: '',
  amountMin: '',
  amountMax: '',
  dateFrom: '',
  dateTo: '',
})

// 页面加载时获取数据
onMounted(() => {
  fetchData()
})

// 获取数据
const fetchData = () => {
  // 转换金额为数字
  if (filters.value.amountMin) {
    filters.value.amountMin = Number(filters.value.amountMin)
  }
  if (filters.value.amountMax) {
    filters.value.amountMax = Number(filters.value.amountMax)
  }
  
  transactionsStore.setFilters(filters.value)
  transactionsStore.fetchTransactions()
}

// 重置筛选条件
const resetFilters = () => {
  filters.value = {
    type: '',
    amountMin: '',
    amountMax: '',
    dateFrom: '',
    dateTo: '',
  }
  fetchData()
}

// 处理分页大小变化
const handleSizeChange = (size) => {
  transactionsStore.setPagination({ size })
  transactionsStore.fetchTransactions()
}

// 处理当前页码变化
const handleCurrentChange = (page) => {
  transactionsStore.setPagination({ page })
  transactionsStore.fetchTransactions()
}
</script>

<style scoped>
.transactions-list {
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
}

.stats-card .stat-value.income {
  color: #67c23a;
}

.stats-card .stat-value.expense {
  color: #f56c6c;
}

.stats-card .stat-value.net.positive {
  color: #67c23a;
}

.stats-card .stat-value.net.negative {
  color: #f56c6c;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.error-alert {
  margin-bottom: 20px;
}

.income {
  color: #67c23a;
  font-weight: bold;
}

.expense {
  color: #f56c6c;
  font-weight: bold;
}
</style>