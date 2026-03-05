
import { useState } from "react"
function Counter(){
    const [count,setcounter]=useState(0);
    return(
    <div>
        <h1>Conter:{count}</h1>
        <button onClick={()=>setcounter(count + 1)}>counter is increses</button><br></br>
        <button onClick={()=> setcounter(count-1)}>Counter is Decrese</button><br></br>
        <button onClick={()=> setcounter(0)}>Reset</button>
    </div>
    )

};
export default Counter;




