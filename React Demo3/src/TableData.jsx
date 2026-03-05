function Table() {
  const userData = [
    { id: 101, Name: "Pandurang", age: 23, email: "surya@gmail.com" },
    { id: 102, Name: "Imran", age: 22, email: "imran@gmail.com" },
    { id: 103, Name: "Shivam", age: 21, email: "shivam@gmail.com" },
    { id: 104, Name: "Rushikesh", age: 23, email: "rushi@gmail.com" },
    { id: 105, Name: "Kiran", age: 22, email: "kiran@gmail.com" },
    { id: 106, Name: "vijay", age: 23, email: "vijay@gmail.com" },
  ];
  return(
  <div>
    <table border="1">
      <thead>
        <tr>
          <td>Id</td>
          <td>Name</td>
          <td>Age</td>
          <td>Email</td>
        </tr>
      </thead>
      <tbody>
        {
            userData.map((user)=>(
        <tr key={user.Name}>
          <td>{user.id}</td>
          <td>{user.Name}</td>
          <td>{user.age}</td>
          <td>{user.email}</td>
        </tr>
            ))
        }

      </tbody>
    </table>
  </div>
        );
}

export default Table;
