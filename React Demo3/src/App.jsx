import { createElement, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
//import './App.css'
// import './ToDo'
import {} from "react";
import Todo from "./ToDo";
import Counter from "./counter";
import Wrapper from "./Wrapper";
import Input from "./inputField";
import CheckBox from "./checkBox";
import Table from "./TableData";
import Clock from "./Clock";


function App() {
  const name = "Pandurang";
  const path =
    "https://cdn.vectorstock.com/i/1000v/78/57/react-icon-blue-hexagon-vector-36587857.jpg";

  const userObj = {
    Name: "Pandurang",
    email: "Surya@gmail.com",
    id: "101",
  };

  const UserArray = [
    "pandurang",
    "Shivam",
    "Imran",
    "Rushikesh",
    "Vijay",
    "Kiran",
  ];

  // alert(sum());

  function sum() {
    // if(op=="+"){
    //   return a+b;

    // }
    // else if(op=="-"){
    //   return a-b;
    // }
    // else{
    //   return a*b;
    let a = 10;
    let b = 20;
    alert("Function Called");
    return 10 + 20;
  }

  const fruit = (name) => {
    alert(name);
  };

  function fun2() {
    const name2 = "Imran";
    alert("Fun2 is called");
  }

  const [fruits, setFruit] = useState("Apple");
  const change = () => {
    setFruit("Banana");
  };

  //hide the element
  const [Hide, setHide] = useState(true);

  const [color,setColor]=useState("Orange");

  return (
    <div>
      <h1>hii </h1>
      <button onClick={() => console.log("hello")}>click</button>
      <Todo />

      <h1>{name ? name : 0.0}</h1>
      <h1>{userObj.id}</h1>
      <h1>{UserArray[3]}</h1>

      <button onClick={sum}>click</button>
      <br></br>
      <button onClick={() => fruit("Mango")}>Mango</button>
      <br></br>
      <button onClick={() => fruit("Grapes")}>Grapes</button>
      <br></br>
      <button onClick={() => fruit("Orange")}>Orange</button>
      <br></br>

      <button onClick={fun2}>submit</button>
      <br></br>
      <h1>{fruits}</h1>
      <button onClick={change}>Change fruits name</button>
      <br></br>
      <Counter />

      <br></br>

      <button onClick={() => setHide(!Hide)}>Hide</button>
      <br></br>

      {Hide ? <h1>Element Hided</h1> : null}

      <Wrapper color="yellow">
        <h1>Hi,Pandurang</h1>
      </Wrapper>
      <Wrapper>
        <h1>Hi,Imran</h1>
      </Wrapper>
      <br></br>

      {/* use the get the value in input field */}

   <Input/>
   <CheckBox/>
   <Table/>

   <br></br>
   <h1>Digital Clock</h1>
   <select name="" id="" onChange={(e)=>setColor(e.target.value)}>
   <option value={"red"}>Red</option>
   <option value={"green"}>Green</option>
   <option value={"blue"}>Blue</option>
   <option value={"yellow"}>Yellow</option>
   </select>
  <Clock color={color}/>

      <img src={path} />
    </div>

    // return createElement("h1",{id:"h1tag"},"Hello Pandurnag");
  );
}

// function sum(){
//   return 20+60;
// }

export default App;
