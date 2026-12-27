import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Application from './pages/Application'

const App = () => {
  return (
    <div>
<Routes>
  <Route path='/' element={<Home />} />
  <Route path='/apply-job/:id' element={<ApplyJob />} />
  <Route path='/appliation' element={<Application />} />
  </Routes>
    </div>
  )
}

export default App