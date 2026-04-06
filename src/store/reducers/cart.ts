import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type Dish = {
  id: number
  nome: string
  descricao: string
  foto: string
  preco: number
  quantidade: number
}

type CartState = {
  items: Dish[]
  isOpen: boolean
}

const initialState: CartState = {
  items: [],
  isOpen: false
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Omit<Dish, 'quantidade'>>) => {
      const item = state.items.find(i => i.id === action.payload.id)

      if (item) {
        item.quantidade += 1
      } else {
        state.items.push({ ...action.payload, quantidade: 1 })
      }

      state.isOpen = true
    },

    removeItem: (state, action: PayloadAction<number>) => {
      const item = state.items.find(i => i.id === action.payload)

      if (item) {
        item.quantidade -= 1

        if (item.quantidade <= 0) {
          state.items = state.items.filter(i => i.id !== action.payload)
        }
      }
    },

    clearCart: (state) => {
      state.items = []
      state.isOpen = false
    },

    openCart: (state) => {
      state.isOpen = true
    },

    closeCart: (state) => {
      state.isOpen = false
    }
  }
})

export const { addItem, removeItem, clearCart, openCart, closeCart } = cartSlice.actions
export default cartSlice.reducer