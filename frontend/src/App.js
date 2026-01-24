import { Route, Routes } from "react-router-dom";
import Main from "./Main";
import { VideoPlayer } from "./components/VideoPlayer";

function App() {
  
  return (
    <div className="min-h-screen bg-black flex flex-col  w-full h-full items-center">
      <Routes>
        <Route path="/" element={<Main/>}> </Route>
        <Route path="/meeting/:id" element={<VideoPlayer/>}> </Route>
      </Routes>
    </div>
  );
}

export default App;
