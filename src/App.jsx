import React from 'react'
import { ModalContextProvider } from './context/ModalContext'
import AppLayout from './Layout/AppLayout'


function App() {
  return (
    <ModalContextProvider>
      <AppLayout />
    </ModalContextProvider>
  )
}

export default App
