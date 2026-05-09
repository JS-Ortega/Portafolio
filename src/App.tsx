import { Outlet } from "react-router-dom"
import { Nav } from "./components/nav"

export const App = () =>{
  return (
    <>
      <Nav/>
      <main>
        <Outlet/>
      </main>
    </>   
  )
}