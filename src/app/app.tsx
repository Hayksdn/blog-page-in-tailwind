import { BrowserRouter, Route, Routes } from "react-router-dom";
import Root from "./root";
import { Layout } from "../shared/layout/layout";
import About from "./about";
import Contact from "./contact";
import Signup from "./signUp";
import Login from "./login";
import BlogPage from "./blogPage";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Root />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/blog/:id" element={<BlogPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
