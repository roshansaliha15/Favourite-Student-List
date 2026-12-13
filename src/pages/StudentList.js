import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

const students = [
  { id: 101, name: "Asif Iqbal" },
  { id: 102, name: "Farhan" },
  { id: 103, name: "Ameera Jasia" },
  { id: 104, name: "Muhammad Hafiz" },
  { id: 105, name: "Zia" },
];

function StudentList() {
  const { favourites, addFavourite } = useContext(StudentContext);

  return (
    <div>
      <h2>Student List</h2>

      {students.map((student) => {
        const isFavourite = favourites.some(
          (item) => item.id === student.id
        );

        return (
          <div key={student.id}>
            <h3>{student.name}</h3>
            <p>Roll Number: {student.id}</p>

            <button
              onClick={() => addFavourite(student)}
              disabled={isFavourite}
            >
              {isFavourite ? "Added to Favourite" : "Add to Favourite"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default StudentList;