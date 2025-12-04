import axios from './axios'

// 定义所有的API接口
const api = {
  // TODO列表接口
  todos: {
    // 获取TODO列表
    getTodos: (params) => {
      return axios.get('/todos', { params })
    },
    // 创建TODO
    createTodo: (data) => {
      return axios.post('/todos', data)
    },
    // 更新TODO
    updateTodo: (id, data) => {
      return axios.put(`/todos/${id}`, data)
    },
    // 删除TODO
    deleteTodo: (id) => {
      return axios.delete(`/todos/${id}`)
    },
  },
  
  // 交易记录接口
  transactions: {
    // 获取交易记录列表
    getTransactions: (params) => {
      return axios.get('/transactions', { params })
    },
    // 创建交易记录
    createTransaction: (data) => {
      return axios.post('/transactions', data)
    },
    // 更新交易记录
    updateTransaction: (id, data) => {
      return axios.put(`/transactions/${id}`, data)
    },
    // 删除交易记录
    deleteTransaction: (id) => {
      return axios.delete(`/transactions/${id}`)
    },
  },
  
  // 报告接口
  reports: {
    // 获取报告列表
    getReports: (params) => {
      return axios.get('/reports', { params })
    },
    // 创建报告
    createReport: (data) => {
      return axios.post('/reports', data)
    },
    // 更新报告
    updateReport: (id, data) => {
      return axios.put(`/reports/${id}`, data)
    },
    // 删除报告
    deleteReport: (id) => {
      return axios.delete(`/reports/${id}`)
    },
  },
}

export default api