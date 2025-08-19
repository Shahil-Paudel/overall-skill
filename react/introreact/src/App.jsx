
// import Counter from "./components/counter"
// import UserProfile from "./components/UserProfile"
// import Form from "./components/Form"
// import UserCard from "./components/UserCard"


// const App =()=> {
//   const username="john"
//   const a = 10
//   const b = 20
//   const fruits =['apple','mango','banana','orange']
//   return (//yauta container chai must necessary
// <div>
//     {/* comment */ } 
//     {/* <h1 className="text-3xl">Hello World</h1>
//         <h2>From Shahil</h2>
//     <p>this is {username}</p> 
//     <p>The sum of {a} and {b} is {a+b}</p>

//     <UserProfile id={101} username="thor"  age={50} address="chitwan"/>like call so we pass argument and sent like object
//     <UserProfile id={102} username="bucky"  age={90} address="pokhara"/>
//     <UserProfile id={103} username="hulk"  age={60} address="lalitpur"/>
//     <h1>list of fruits</h1>
//     {fruits.map((items,index)=>(
//       <p key={index}> {items}</p>
//     ))} */}
//     {/* <Counter/> */}
//   {/* <Form/> */}
//   <UserCard/>
// </div>  )
// }
// //react ma hamle js and html lai yakaithau ma lekhna milcha
// export default App//yo app mathi lekheko ko function ko naam ho

import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Homepage from './pages/Homepage'
import Productpage from './pages/Productpage'
import Cartpage from './pages/Cartpage'
import SingleProductPage from './pages/SingleProductPage'
import NotFoundPage from './pages/NotFoundPage'
import ProtectedRoute from './utils/ProtectedRoute'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        {/*path lay chai home page vitra k k cha vanmerw dekhaidincha*/ }
        <Route path="/"  element={<Homepage/>}/>
        <Route path="/Products"  element={<Productpage/>}/>
        <Route path="/cart" element={<Cartpage/>}/>
        {/*: paxi abcdef...  j lekhda pani vayo*/}
        <Route path="/Product/:id" element={<SingleProductPage/>}/>
        {/*path ma * deyem vane path if not found go to this page by default*/}
        <Route path='*'  element={<NotFoundPage/>}/>
        <Route element={<Productpage/>}>
          <Route path='/cart' element={<Cartpage/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App