import "./css/App.css";
import { Home } from "./pages/home";
import { Projects } from "./pages/projects";
import { Writing } from "./pages/writing";
import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/projects" element={<Projects></Projects>}></Route>
        <Route path="/writing" element={<Writing></Writing>}></Route>
      </Routes>
    </>
  );
}
