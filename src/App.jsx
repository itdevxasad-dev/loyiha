import React from 'react';
import Layout from './components/Layout';
import Home from './Pages/Home';
import Courses from "./Pages/Courses";
import History from "./Pages/History";
import Loyihalar from "./Pages/Loyihalar";
import Login from './Components/Login';
import Register from './Components/Register';
import Contact from "./Components/Contact";
import FirstPage from './Components/FirstPage';
import CourseDetail from './Components/CourseDetail';
import Profile from "./Components/Profile"
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/firstpage" element={<FirstPage />} />
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<Layout />}>
          <Route path='/home' element={<Home />} />
          <Route path='/courses' element={<Courses />} />
          <Route path='/courses/:id' element={<CourseDetail />} />
          <Route path='/history' element={<History />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/profile' element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
