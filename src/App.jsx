import { RouterProvider } from 'react-router-dom';
import './App.css';
import router from './routes/router';
import Register from './components/auth/register/Register';

function App() {
   return (
      <>
         <RouterProvider router={router} />
         {/* <Register /> */}
      </>
   )
}

export default App
