import { RouterProvider} from "react-router";
import './style.scss'
import { router } from './app.routes.jsx'
import { AuthProvider } from "./features/auth/auth.context.jsx";
function App() {
  
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App
