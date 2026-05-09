import { Outlet } from "react-router-dom"
import { Nav } from "./components/nav"
import { Footer } from "./components/footer"

export const App = () =>{
  return (
    <>
      <Nav/>
      <main>
        <Outlet/>
      </main>
      <Footer/>
    </>   
  )
}