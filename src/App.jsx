import React from 'react'
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import NotFound from './pages/NotFound'
import Calendar from './pages/Calendar'

const theme = createTheme({
  palette: {
    mode: 'light',
  },
})


function Layout() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="fixed top-6 bottom-6 left-6 w-72 rounded-3xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
        <Sidebar />
      </div>
      <div className="ml-80 mr-6">
        <Navbar />
        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route element={<Layout />}> 
            <Route index element={<Dashboard />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="calendar" element={<Calendar />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </ThemeProvider>
  )
}
export default App;