import { useState } from "react"

function App() {
  const [color, setColor] = useState("olive")

  return (
    <>
    <div className="w-full h-screen duration-200" style={{backgroundColor: color}}>
    <div className="fixed flex flex-wrap  justify-center bottom-12 inset-x-0 px-2">
    <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
      
      <botton onClick={() => setColor("red")}className="outline-none px-4 py-1 rounded-full text-white" style={{backgroundColor: "red"}}>RED</botton>
      <botton onClick={() => setColor("green")}className="outline-none px-4 py-1 rounded-full text-white" style={{backgroundColor: "green"}}>GREEN</botton>
      <botton onClick={() => setColor("blue")}className="outline-none px-4 py-1 rounded-full text-white" style={{backgroundColor: "blue"}}>BLUE</botton>
      <botton onClick={() => setColor("pink")}className="outline-none px-4 py-1 rounded-full text-white" style={{backgroundColor: "pink"}}>PINK</botton>
      <botton onClick={() => setColor("black")}className="outline-none px-4 py-1 rounded-full text-white" style={{backgroundColor: "black"}}>BLACK</botton>
      <botton onClick={() => setColor("orange")}className="outline-none px-4 py-1 rounded-full text-white" style={{backgroundColor: "orange"}}>ORANGE</botton>
      <botton onClick={() => setColor("grey")}className="outline-none px-4 py-1 rounded-full text-white" style={{backgroundColor: "grey"}}>GREY</botton>
       <botton onClick={() => setColor("olive")}className="outline-none px-4 py-1 rounded-full text-white" style={{backgroundColor: "olive"}}>OLIVE</botton>
    </div>
    </div>
    </div> 
    </>
  )
}

export default App
