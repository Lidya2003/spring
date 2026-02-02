// import React, { Component } from 'react'
// import Nav from './task/Nav'
// import "./App.css"


// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <Nav></Nav>
//       </div>
//     )
//   }
// }




// ========================================FBC===================================================


// import React from 'react'
// import Nav from './Function/Nav'

// const App = () => {
//   return (
//     <div>
//       <Nav></Nav>
//     </div>
//   )
// }

// export default App

//======================================================state======================================

// import React, { Component } from 'react'

// export default class App extends Component {
//   constructor(){
//     super()
//     this.state={
//       Subject:"javascript"
//     }
//   }
//   handleChange=()=>{
//     this.setState({Subject:"reactjs"})
//     document.body.style.backgroundColor="yellow"


//   }
//   render(){
//     return(
//       <div>
//         <h1>{this.state.Subject}</h1>
//         <button onClick={this.handleChange}>click</button>
//       </div>
//     )
//   }

  //===========================================================================================
  // import React, { Component } from 'react'
  
  // export default class App extends Component {
  //   constructor() {
  //     super()
  //     this.state={
  //       count:0

  //     }
  //   }
  //   handleIncreament=()=>{
  //     this.setState({count:this.state.count+1})
      
  //   }
  //   handleDecrement=()=>{
  //     this.setState({count:this.state.count-1})
      
  //   }
  //   getBackgroundcolor=()=>{
  //     const{count}=this.state
  //     if (count>20) return 'pink'
  //     if (count>15) return 'red'
  //     if (count>10) return 'green'
  //     if (count>5)  return 'orange'
  //     return'yellow'

  //   }
  //   render(){
  //     const bgColor =this.getBackgroundcolor()
  //     return (
  //       <div style={{backgroundColor: bgColor,padding:'50px',textAlign:'center',minHeight:'100vh'}}>
  //         <h1> {this.state.count}</h1>
  //         <button onClick={this.handleIncreament}>Increment</button>
  //         <button onClick={this.handleDecrement}>Decrement</button>

  //       </div>
      
  //     )
  //   }
  // }
  // ============================================================bulb===============================================  
  // import React, { Component } from 'react'
  // import bulbOff from "./assist/lid1.jpg"
  // import bulbOn from "./assist/lid.webp"
  
  
  // export default class App extends Component {
  //   constructor(){
  //     super()
  //     this.state={
  //       bulb:bulbOff

  //     }

  //   }
  //   turnOn=()=>{
  //     this.setState({bulb:bulbOn})

  //   }
  //   turnOff=()=>{
  //     this.setState({bulb:bulbOff})
  //   }

    
  //   render() {
  //     return (
  //       <div className="container">
  //         <img height={500} width={500} src={this.state.bulb} alt='Bulb'></img>
  //         <br></br>
  //         <button onClick={this.turnOn}>ON</button>
  //         <button onClick={this.turnOff}>OFF</button>
  //         </div>
  //     )
  //   }
  // }
 // ============================================================video=========================================


// import React, { useState } from 'react'
// import VIDEO from "./assist/Ed Sheeran - Thinking out Loud (Lyrics).mp4"
// const App = () => {
//     let [play,setplay] =useState(true)
//     let handlePlay=()=>{
//         setplay(!play)
//         let max=document.getElementById("max")
//         if(play==true){
//             max.play()
//         }
//         else{
//             max.pause()
//         }
//     }
//       return (
//     <div>
//       <video src={VIDEO} id='max'  height={600} width={400}></video>
//       <button onClick={handlePlay}>play/pause</button>
//     </div>
//   )
// }

// export default App


//===========================================================fbc=======================================

// import React, { useState } from "react";
// import "./App.css";

// export default function App() {
//   const [count, setCount] = useState(0);

//   const handleIncrement = () => {
//     setCount(prev => prev + 1);
//   };

//   const handleDecrement = () => {
//     setCount(prev => prev - 1);
//   };

//   let bgColor = "white";

//   if (count === 5) {
//     bgColor = "red";
//   } else if (count > 10) {
//     bgColor = "lightgreen";
//   }

//   return (
//     <div
//       style={{
//         backgroundColor: bgColor,
//         height: "100vh",
//         width: "100%",
//         textAlign: "center",
//         paddingTop: "50px",
//       }}
//     >
//       <h1>{count}</h1>
//       <button onClick={handleIncrement}>Increment</button>
//       <button
//         onClick={handleDecrement}
//         disabled={count <= 0} 
//         style={{ marginLeft: "10px" }}
//       >
//         Decrement
//       </button>
//     </div>
//   );
// }
//======================================= fbc====================================
// ============================================================

// import { useState } from "react";
// import "./App.css";
// const Radius =()=>{
//   let[state,setsate]=userState(true)

//   let handleChange=()=>{
//     let max=document.getElementById("max")
//     let h1=document.getElementById("h1")
//     setsate(false)

//     if(state==true){
//       h1.style.transform="translate(-100px)"
//       h1.style.transition="6s"
//       setTimeout(() =>{
//         max.style.backgroundColor="red"
//       },6000)
//     }
//   }
// return (
//   <div>
//     <div id="max"></div>
//     <h1 id="h1" onClick={handleChange}>==</h1>
//   </div>
// )
// }
// export default App

//====================================================props==============================================

// import React, { Component } from 'react'
// import Cart from './Cart'
// export default class App extends Component {
//   constructor(){
//     super()
//     this.state={
//       name:"lidya"
//     }
//   }

//   render() {
//     return (
//       <div>
//         <Cart max={this.state.name}></Cart>
//       </div>
//     )
//   }
// }
//============================================================================
// import React, { Component } from 'react'
// import Cart from './Cart'
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <Cart data={"hloo i am lidya"}></Cart>
//       </div>
//     )
//   }
// }
//=========================================================
// import React, { Component } from 'react'
// import Cart from './Cart'
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <Cart data={{ name:"lidya",place:"london"}}></Cart>
//       </div>
//     )
//   }
// }
//==============================================================================

// import React from 'react'
// import Cart from './Cart'
// import Product from './Product'
// import json from "./data.json"

// function App() {
//   return (
//     <div>
//       <Cart lio={<Product lio1={json}></Product>}></Cart>
//     </div>
//   )
// }

// export default App
//=================================================================

// import React, { useState } from 'react'
// import VIDEO from './data.json'
// import VideoContainer from './youtube/VideoContainer'


// const App = () => {
//   let [state,setState]=useState(VIDEO)


//   let [play,setPlay]=useState(state[0])

//   let handlePlay=(bun)=>{
    
//     setPlay(bun.videoUrl)
    

//   }
//   return (
//     <div>
//       <VideoContainer gun={handlePlay} state={state} play={play}></VideoContainer>
//     </div>
//   )
// }

// export default App

// =================================================================
//  import React, { useRef, useState } from 'react'
 
//  const App = () => {
//   let [state,setState]= useState("")
//   let txtRef = useRef()
//   let handleTxt = ()=>{
//     setState(txtRef.current.value)

//   }
//    return (
//      <div>
//       <input ref={txtRef}type="text" name="" id="" />
//     <button onClick={handleTxt}>SUBMIT</button>
//     <h1>{state}</h1>
//      </div>
//    )
//  }
//  export default App 

// import React, { useRef, useState } from 'react'

// const App = () => {
//   let [username, setUsername] = useState("")
//   let [password, setPassword] = useState("")
//   let userRef = useRef()
//   let passRef = useRef()

//   let handleTxt = () => {
//     setUsername(userRef.current.value)
//     setPassword(passRef.current.value)
//   }
//   return (
//     <div>
//       <input ref={userRef} type='text' name='username'placeholder='Username' /><br></br>
//       <input ref={passRef} type='password' name='password'placeholder='Password' /><br></br>
//       <button onClick={handleTxt}>Submit</button>
//       <table border={1}>
//         <th>username
//           <td>{username}</td>
//         </th>
//         <th>password
//         <td>{password}</td>

//         </th>

//       </table>
//     </div>
//   )
// }

// export default App
//========================================
import React, { Component, createRef } from 'react'

class App extends Component {
  constructor() {
    super();
    this.state = {
      username: '',
      password: ''
    }

    this.userRef = createRef()
    this.passRef = createRef()
  }

  handleTxt = () => {
    this.setState({
      username: this.userRef.current.value,
      password: this.passRef.current.value
    })
  }

  render() {
    return (
      <div>
        <input ref={this.userRef} type="text" name="username" placeholder="Username"/>
        <br />
        <input ref={this.passRef} type="password" name="password" placeholder="Password"/>
        <br />
        <button onClick={this.handleTxt}>Submit</button>

        <table border={1}>
          <thead>
            <tr>
              <th>Username</th>
              <th>Password</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{this.state.username}</td>
              <td>{this.state.password}</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }
}

export default App