import useToggle from "./useToggle"

export default function App(){

  const [value,toggleValue]=useToggle(true);

  const [ data,setData]=useToggle(true);

  return(
    <div>
      <button onClick={toggleValue}>
        Toggle Heading
      </button>
      
      <button onClick={()=>toggleValue(false)}>
        Hide Heading
        </button>
        <button onClick={()=>toggleValue(true)}>
        Show Heading
        </button>

        {
          value? <h1>Custom Hooks in React js</h1>:null
        }

        <hr />


        <button onClick={setData}>
        Toggle Heading
      </button>
      
      <button onClick={()=>setData(false)}>
        Hide Heading
        </button>
        <button onClick={()=>setData(true)}>
        Show Heading
        </button>

        {
         data? <h1>Second heading</h1>:null
        }
    </div>
  )
}

