import { useEffectEvent } from "react";
import { useEffect,useState } from "react";



function App(){
  const [count,setcount]=useState(0)
  const couontControl = useEffectEvent(()=>{
    setcount(count +1)
  })
  useEffect(()=>{
    const internal = setInterval(()=>{
      couontControl();
    },1000)

    console.log(internal)
    return ()=>clearInterval(internal)
  },[])
  return (
    <h1>{count}</h1>
  )
}

export default App;