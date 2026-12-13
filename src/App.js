import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <h1> Favourite Student List</h1>

        <nav>
          <Link to="/">Student List</Link>
          <Link to="/favourites">Favourite Students </Link>
        </nav>

        <Routes>
          <Route path="/" element={<StudentList />} />
          <Route path="/favourites" element={<FavouriteStudents />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;