import {Routes, Route} from "react-router-dom";

import { App } from "../App";

import { Home } from '../views/HomePage/homePage';
import { Experience } from "../views/ExperiencePage/experiencePage";
import { Hardware } from "../views/HardwarePage/hardwarePage";
import { Photo } from "../views/PhotoPage/photoPage";

export const AppRoute = () => {
  return (
    <Routes>
      <Route element={<App/>}>
        <Route path='/' element={<Home/>}/>
        <Route path='/experiencia' element={<Experience/>}/>
        <Route path='/hardware' element={<Hardware/>}/>
        <Route path='/fotografia' element={<Photo/>}/>
      </Route>
    </Routes>
  )
}
