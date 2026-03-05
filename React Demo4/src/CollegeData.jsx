import Student from "./Student";

const College = ({ college }) => {
    console.log(college);
    
  return (
    <div
      style={{
        backgroundColor: "#a9cde1ff",
        padding: "10px",
        borderBottom: "2px solid black",
        margin: "25px",
        borderRadius: "10px",
      }}
    >
      <ul>
        <li>
          <h1>College: {college.name}</h1>
        </li>
        <li>
          <h3>City: {college.city}</h3>
        </li>
        <li>
          <h3>Website: {college.website}</h3>
        </li>
      </ul>
      <Student student={college.student}/>
    </div>
  );
};
export default College;
