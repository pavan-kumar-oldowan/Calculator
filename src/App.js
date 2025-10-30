import "./App.css"
import Keyboard from "./keyboard"
import { useState } from "react"
function App(){
   let [input,updateinput] = useState("")
   function handleClick(value){
          updateinput(input+value)
   }
   function calculate(value){
        let put= eval(input);
        updateinput(put);
   }
   function handleClear(value){
       updateinput("")
   }
  return(
    <div className="container">
       <h1 className="text-center">Calculator app using React</h1>
       <div className="caluclator">
          <input type="text" className="output" value={input}></input>
          <Keyboard handleClick={handleClick} calculate={calculate} handleClear={handleClear}></Keyboard>
       </div>
    </div>
  )
}
export default App