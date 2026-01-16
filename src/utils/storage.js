const INFO_KEY = 'shopping_info'
const HISTORY_KEY = 'shopping_history'

export const setInfo = (obj) => {
  localStorage.setItem(INFO_KEY, JSON.stringify(obj))
}

export const getInfo = () => {
  const info = localStorage.getItem(INFO_KEY)
  return info ? JSON.parse(info) : { token: '', userId: '' }
}

export const clearInfo = () => {
  localStorage.removeItem(INFO_KEY)
}

export const setHistory = (arr) => {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(arr))
}

export const getHistory = () => {
  const history = localStorage.getItem(HISTORY_KEY)
  return history ? JSON.parse(history) : []
}

export const clearHistory = () => {
  localStorage.removeItem(HISTORY_KEY)
}
