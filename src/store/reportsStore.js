import { defineStore } from 'pinia'
import api from '../api/api'

// 定义报告的状态管理store
export const useReportsStore = defineStore('reports', {
  // 状态
  state: () => ({
    reports: [], // 报告列表数据
    loading: false, // 加载状态
    error: null, // 错误信息
    pagination: {
      page: 1, // 当前页码
      size: 10, // 每页条数
      total: 0, // 总条数
    },
    filters: {
      // 筛选条件
      type: '', // 报告类型
      dateFrom: '', // 开始日期
      dateTo: '', // 结束日期
    },
  }),

  // 计算属性
  getters: {
    // 获取所有报告类型
    reportTypes: (state) => {
      if (!state.reports) return []
      return [...new Set(state.reports.map(report => report.type))]
    },
  },

  // 动作
  actions: {
    // 获取报告列表
    async fetchReports() {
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

        const response = await api.reports.getReports(params)
        
        // 更新状态
        this.reports = response.data || []
        this.pagination.total = response.total || 0
      } catch (error) {
        this.error = error.message || '获取报告失败'
        console.error('获取报告失败:', error)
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
      this.reports = []
      this.loading = false
      this.error = null
      this.pagination = {
        page: 1,
        size: 10,
        total: 0,
      }
      this.filters = {
        type: '',
        dateFrom: '',
        dateTo: '',
      }
    },
  },
})