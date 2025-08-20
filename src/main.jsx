import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import User from './routes/User.jsx'
import Admin from './routes/Admin.jsx'

const router = createBrowserRouter([
  {
    path:'/',
    element:<App /> ,
    children:[
      {
        path:'',
        element:<User/>
      },
      {
        path:'admin',
        element:<Admin/>
      }
    ] 
  }
])
createRoot(document.getElementById('root')).render(
  <RouterProvider router={router}/>
)
