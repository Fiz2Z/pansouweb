import axios from 'axios'

const api = axios.create({ timeout: 30000 })

api.interceptors.response.use(
  response => response.data,
  error => {
    if (axios.isCancel(error)) throw error
    if (error.code === 'ECONNABORTED') throw new Error('搜索超时，请稍后重试。')
    if (error.response?.status === 401) throw new Error('此 PanSou 服务需要登录，请联系管理员。')
    const message = error.response?.data?.message
    throw new Error(typeof message === 'string' && message || '无法连接 PanSou 服务，请检查网络和后端配置。')
  }
)

export async function searchNetdisk({ kw, cloud_types }, signal) {
  const body = { kw, res: 'merge' }
  if (cloud_types.length) body.cloud_types = cloud_types

  const response = await api.post('/api/search', body, { signal })
  const data = response?.data ?? response
  if (response?.code != null && ![0, 200].includes(response.code)) {
    throw new Error(response.message || '搜索失败，请稍后重试。')
  }
  if (!data || typeof data !== 'object' || (!data.merged_by_type && data.total !== 0)) {
    throw new Error('未收到有效的搜索结果，请检查 PanSou 接口地址。')
  }
  return data.merged_by_type || {}
}

export async function checkApiHealth(signal) {
  const response = await api.get('/api/health', { signal, timeout: 5000 })
  return (response?.data ?? response)?.status === 'ok'
}
