import { defineStore } from 'pinia'
import api from '../api/api'

// 定义TODO列表的状态管理store
export const useTodosStore = defineStore('todos', {
  // 状态
  state: () => ({
    todos: [], // TODO列表数据
    loading: false, // 加载状态
    error: null, // 错误信息
    pagination: {
      page: 1, // 当前页码
      size: 10, // 每页条数
      total: 0, // 总条数
    },
    filters: {
      // 筛选条件
      title: '', // 标题
      completed: null, // 完成状态
    },
  }),

  // 计算属性
  getters: {
    // 获取已完成的TODO数量
    completedTodosCount: (state) => {
      if (!state.todos) return 0
      return state.todos.filter(todo => todo.completed).length
    },
    // 获取未完成的TODO数量
    pendingTodosCount: (state) => {
      if (!state.todos) return 0
      return state.todos.filter(todo => !todo.completed).length
    },
  },

  // 动作
  actions: {
    // 获取TODO列表
    async fetchTodos() {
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

        const response = await api.todos.getTodos(params)
        
        // 更新状态
        this.todos = response.data || []
        this.pagination.total = response.total || 0
      } catch (error) {
        this.error = error.message || '获取TODO列表失败'
        console.error('获取TODO列表失败:', error)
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
      this.todos = []
      this.loading = false
      this.error = null
      this.pagination = {
        page: 1,
        size: 10,
        total: 0,
      }
      this.filters = {
        title: '',
        completed: null,
      }
    },
  },
})