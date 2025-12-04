import { defineStore } from 'pinia'
import api from '../api/api'

// 定义交易记录的状态管理store
export const useTransactionsStore = defineStore('transactions', {
  // 状态
  state: () => ({
    transactions: [], // 交易记录列表数据
    loading: false, // 加载状态
    error: null, // 错误信息
    pagination: {
      page: 1, // 当前页码
      size: 10, // 每页条数
      total: 0, // 总条数
    },
    filters: {
      // 筛选条件
      type: '', // 交易类型
      amountMin: '', // 最小金额
      amountMax: '', // 最大金额
      dateFrom: '', // 开始日期
      dateTo: '', // 结束日期
    },
  }),

  // 计算属性
  getters: {
    // 获取收入总额
    incomeTotal: (state) => {
      if (!state.transactions) return 0
      return state.transactions
        .filter(transaction => transaction.type === 'income')
        .reduce((total, transaction) => total + transaction.amount, 0)
    },
    // 获取支出总额
    expenseTotal: (state) => {
      if (!state.transactions) return 0
      return state.transactions
        .filter(transaction => transaction.type === 'expense')
        .reduce((total, transaction) => total + transaction.amount, 0)
    },
    // 获取净收入
    netIncome: (state, getters) => {
      if (!getters) {
        return 0
      }
      const incomeTotal = getters.incomeTotal || 0
      const expenseTotal = getters.expenseTotal || 0
      return incomeTotal - expenseTotal
    },
  },

  // 动作
  actions: {
    // 获取交易记录列表
    async fetchTransactions() {
      this.loading = true
      this.error = null

      try {
        // 构建请求参数
        const params = {
          page: this.pagination.page,
          size: this.pagination.size,
          ...this.filters,
        }

        // 移除值为null或空字符串的参数
        Object.keys(params).forEach(key => {
          if (params[key] === null || params[key] === '') {
            delete params[key]
          }
        })

        const response = await api.transactions.getTransactions(params)
        
        // 更新状态
        this.transactions = response.data || []
        this.pagination.total = response.total || 0
      } catch (error) {
        this.error = error.message || '获取交易记录失败'
        console.error('获取交易记录失败:', error)
      } finally {
        this.loading = false
      }
    },

    // 设置筛选条件
    setFilters(filters) {
      this.filters = { ...this.filters, ...filters }
      // 筛选条件变化时，重置到第一页
      this.pagination.page = 1
    },

    // 设置分页参数
    setPagination(pagination) {
      this.pagination = { ...this.pagination, ...pagination }
    },

    // 重置状态
    resetState() {
      this.transactions = []
      this.loading = false
      this.error = null
      this.pagination = {
        page: 1,
        size: 10,
        total: 0,
      }
      this.filters = {
        type: '',
        amountMin: '',
        amountMax: '',
        dateFrom: '',
        dateTo: '',
      }
    },
  },
})