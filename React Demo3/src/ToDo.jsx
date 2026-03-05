function Todo() {
  function callFun() {
    alert("Fuction Called");
  }
  return (
    <div>
      <h1>Hello Pandurnag</h1>
     

      <ul>
        <li>Imran</li>
        <li>Shivam</li>
        <li>Rushikesh</li>
        <li>Vijay</li>
        <li>Kiran</li>
      </ul>

      <button onClick={callFun}>Click</button>
    </div>
  );
}
// {/* <script>
//     function call(params) {

//     }
// </script> */}

export default Todo;
