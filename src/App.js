import { useState } from "react";
import Shox from "./shox";

// Header va Footer
function Header() {
  return <h2>Bu Header qismi</h2>;
}

function Footer() {
  return <h3>Bu Footer qismi</h3>;
}

function App() {
  // 4
  const [text, setText] = useState("salom");

  // 5
  const [list] = useState([
    { id: 1, title: "React" },
    { id: 2, title: "JSX" },
    { id: 3, title: "Props" },
  ]);

  // 6
  const [count, setCount] = useState(0);

  // 7
  const [input, setInput] = useState("");

  // 8
  const [show, setShow] = useState(true);

  // 9
  const [color, setColor] = useState("blue");

  // 10
  const [items, setItems] = useState(["Apple", "Banana"]);

  const addItem = () => {
    setItems([...items, "Yangi meva"]);
  };

  return (
    <div>
      {/* 1 */}
      <h1>React ga xush kelibsiz!</h1>

      {/* 2 */}
      <Header />

      {/* 3 */}
      <Shox name="Bobur" />
      <Shox name="Dilshod" />
      <Shox name="Nuriddin" />

      {/* 4 */}
      <button onClick={() => setText(text === "salom" ? "hayr" : "salom")}>Matnni almashtir</button>
      <p>{text}</p>

      {/* 5*/}
      <ul>
        {list.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>

      {/* 6 */}
      <button onClick={() => setCount(count + 1)}>+</button>
      <p>Hisob: {count}</p>

      {/* 7 */}
      <input
        type="text"
        placeholder="Nimadir yoz..."
        onChange={(e) => setInput(e.target.value)}
      />
      <p>Input qiymati: {input}</p>

      {/* 8 */}
      <button onClick={() => setShow(!show)}>Ko‘rsat/Yashir</button>
      {show && <p>Bu matn ko‘rinayapti</p>}

      {/* 9 */}
      <button onClick={() => setColor(color === "blue" ? "red" : "blue")}>Rangni almashtir</button>
      <p style={{ color: color }}>matnning rangi o‘zgartiradi</p>

      {/* 10 */}
      <button onClick={addItem}>qo‘shish</button>
      <ul>
        {items.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>

      <Footer />
    </div>
  );
}

export default App;
