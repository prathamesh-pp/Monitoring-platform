import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { dashboardData, type Category, type Widget } from './data/dashboard'

const STORAGE_KEY = 'cnapp-dashboard-v1'
function loadCategories(): Category[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved) as Category[]
  } catch { /* Use the assignment's starter data when storage is unavailable. */ }
  return dashboardData
}

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: { categories: loadCategories() },
  reducers: {
    addWidget(state, action: PayloadAction<{ categoryId: string; widget: Widget }>) {
      state.categories.find(category => category.id === action.payload.categoryId)?.widgets.push(action.payload.widget)
    },
    removeWidget(state, action: PayloadAction<{ categoryId: string; widgetId: string }>) {
      const category = state.categories.find(item => item.id === action.payload.categoryId)
      if (category) category.widgets = category.widgets.filter(widget => widget.id !== action.payload.widgetId)
    },
  },
})

export const { addWidget, removeWidget } = dashboardSlice.actions
export const store = configureStore({ reducer: { dashboard: dashboardSlice.reducer } })
store.subscribe(() => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState().dashboard.categories)) } catch { /* Storage can be disabled by the browser. */ }
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
