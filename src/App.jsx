import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Login from './Login';
import Signup from './Signup';
import Home from './Home';
import "./App.css"

// 1. Define your routes configuration array
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
]);




export default function App(){

  return <RouterProvider router={router} />;

  

}