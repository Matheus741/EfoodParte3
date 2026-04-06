import { GlobalStyle } from './styles/GlobalStyle'
import AppRoutes from './routes'
import Checkout from './components/Checkout'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from './store'
import { closeCart } from './store/reducers/cart'

function App() {
  const dispatch = useDispatch()
  const { isOpen } = useSelector((state: RootState) => state.cart)

  return (
    <>
      <GlobalStyle />
      <AppRoutes />
      <Checkout isOpen={isOpen} onClose={() => dispatch(closeCart())} />
    </>
  )
}

export default App