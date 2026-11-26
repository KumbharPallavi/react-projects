import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Test from './components/Test.jsx'
import Arr from './components/Arr.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Test />
    <Arr  title="Test"/>
  </StrictMode>,
)
