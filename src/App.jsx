import { Routes, Route } from 'react-router-dom';
import Second from './pages/Second';
import First from './pages/First';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<First />} />
        <Route path="/second" element={<Second />} />
      </Routes>
    </div>
  )
}

export default App