import Home from "../Home"
import { Routes, Route, Link } from "react-router-dom"

export default function Main() {
  return (
    <>
     
 
       <Routes>
        <Route path="/" element={<Home />} />
       </Routes> 
      
    </>
  )
}