
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CourseLocations from "./pages/CourseLocations";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/courses/:category"
          element={<CourseLocations />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
