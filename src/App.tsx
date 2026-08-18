
import "./App.css";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import MasterLayout from "./layouts/MasterLayout";
import NotFound from "./components/NotFound";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";

function App() {
  const routes = createBrowserRouter([
    {
      path:"/",
      element:<MasterLayout/>,
      errorElement:<NotFound/>,
      children:[
        {index:true, element:<Navigate to="/home" replace/>},
        {path:"home", element:<Home/>},
        {path:"products", element:<Products/>},
        {path:"categories", element:<Categories/>},
        {path:"about", element:<About/>},
        {path:"contact", element:<Contact/>},
        {path:"cart", element:<Cart/>}

      ]
    }
  ])

  return (
    <>
    <RouterProvider router={routes}></RouterProvider>
    
    
    </>
  )
}

export default App
