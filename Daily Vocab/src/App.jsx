import { useState, useEffect } from "react";
import SelectAvatar from "./SelectAvatar";
import { MoveLeft, MoveRight } from "lucide-react";
import "./App.css";
import Words from "./Words";

function App() {
  const user = localStorage.getItem("name");
  const imgUrl = localStorage.getItem("vocab-app-user");
  return (
    <div className="flex justify-center items-center h-screen bg-black text-white overflow-hidden relative">
      {user && imgUrl ? <Words /> : <SelectAvatar />}
    </div>
  );
}

export default App;
