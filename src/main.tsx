import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import './clases/strings.ts'
import './clases/arra.ts'
import './clases/objetos.ts'
import './clases/funciones.ts'
import './clases/array.ts'
import './clases/import.ts'
import Bancos from './bancos.tsx'
import HolaMundo from './HolaMundo.tsx'
import Variables from './Variables.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HolaMundo></HolaMundo>
    <Variables></Variables>
    <Bancos></Bancos>
  </StrictMode>
)
