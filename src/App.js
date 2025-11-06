import './App.css';
import Mainpage from './Component/Mainpage';
import MealInfo from './Component/MealInfo';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Mainpage />} />
        <Route path="/:mealid" element={<MealInfo />} />
      </Routes>
    </>
  );
}

export default App;
