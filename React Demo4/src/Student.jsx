const Student = ({student}) => {
  return (
    <div>
      <h1>Student Details</h1>
      {
      student.map((student) => (
        <ul>
          <li>Name: {student.name}</li>
        </ul>
      ))
      }

    </div>
  );
};
export default Student;
