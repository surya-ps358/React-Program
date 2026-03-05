import { useEffect, useState } from "react"

const Clock=({color})=>{

    const [Time,setTime]=useState(0);

    useEffect(()=>{
        setInterval(()=>{
            setTime(new Date().toLocaleTimeString());
        },100)

    },[])
    return(
        <div>
            <h1 style={{color:color,backgroundColor:"#1c1c1c",width:"180px", padding:"10px",borderRadius:"5px"}}>{Time}</h1>
        </div>
    )
}
export default Clock;
