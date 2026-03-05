import { useState } from "react";
function Input(){
    const [valu,setValue]=useState("");
    return(
        <div>
             <input type="text" value={valu} onChange={(event)=>setValue(event.target.value)} placeholder="Enter the text" />
             <h1>{valu}</h1>

             <button onClick={()=>setValue("")} disabled={!valu}>Clear Text</button>
   
        </div>
    );
}

export default Input;
