import { useState } from "react";

function CheckBox() {
  const [Box, setBox] = useState([]);
  const handelBox = (e) => {
  
    const event=e.target.value;
    const checked=e.target.checked;
    if (event) {
      setBox([...Box,event]);
    } else {
      setBox([Box.filter((element) => element !== event)]);
    }
  };

  return (
    <div>
      <h1>Select your Skills</h1>
      <input onChange={handelBox} type="checkbox" id="php" value="php"/>
        <label htmlFor="php" id="php">PHP</label>
        <br />
        <input onChange={handelBox} type="checkbox" id="java" value="java" />
        <label htmlFor="java" id="java"> JAVA</label>
        <br />
        <input onChange={handelBox} type="checkbox" id="py"  value="py"/>
        <label htmlFor="py" id="py">PYTHON</label>
    
      <h1>Selected Skill : {Box.join(", ")}</h1>
    </div>
  );
}
export default CheckBox;



