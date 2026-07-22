//import MyCounter from "./Counter";
// import Page from './pages/Pages';
// import Card from "./organisms/Card";
// import SearchBar from "./molecules/SearchBar";
// import Heading from "./atoms/Heading";
// import InputField from "./atoms/InputField";
// import {Add} from './Math'
import { Routes, Route } from 'react-router-dom';
import MyCounter from './Counter'
import First from './First';
function App(){
  return(
    <>
      <Routes>
        <Route path="/counter" element={<MyCounter />} />
        <Route path="/first" element={<First />} />
        <Route path="*" element={<h1>Incorrect Route</h1>}/>
        
      </Routes>
    </>
  );
}

export default App;
