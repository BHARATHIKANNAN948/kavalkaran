import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { BrowserRouter, Route,Routes } from 'react-router-dom';
import Home from './Views/Home';
import About_us from './Component/About-Us';

function App() {
  return (
    <div className="App">

      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About_us />} />
      </Routes>
      </BrowserRouter>
     
    </div>
  );
}

export default App;
