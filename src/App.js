import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Imsalom from "./Salom"; 

function App() {
  const [text, setText] = useState("Salom");

  const toggleText = () => {
    setText(prev => prev === "Salom" ? "Hayr" : "Salom");
  };

  return (
    <div>
      <Header />

      <h1>React ga xush kelibsiz!</h1>

      <button onClick={toggleText}>Matnni almashtirish</button>
      <h2>{text}</h2>

      <Imsalom name="Bobur" />
      <Imsalom name="Dilshod" />
      <Imsalom name="Nuradin" />

      <Footer />
    </div>
  );
}

export default App;
