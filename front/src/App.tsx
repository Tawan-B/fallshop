import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './login/Login.tsx';
import Home from './home/Home.tsx';
import SignUp from './sign-up/SignUp.tsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/sign-up" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;