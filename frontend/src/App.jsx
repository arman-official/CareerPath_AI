import { RouterProvider} from "react-router";
import './style.scss'
import { router } from './app.routes.jsx'

function App() {
  
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
