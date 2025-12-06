import { useState } from "react";
import Shox from "./shox";

// 7
function Card({ title, text }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

// 8
function MyButton({ btn, color }) {
  return (
    <button style={{ background: color, padding: "10px", margin: "5px" }}>
      {btn}
    </button>
  );
}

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
  const [names, setNames] = useState(["Ali", "Vali", "Sami"]);
  const removeLast = () => {
    setNames(names.slice(0, -1));
  };

  // 9
  const [input, setInput] = useState("");

  // 10
  const students = [
    { ism: "Alif", yosh: 16 },
    { ism: "Laylo", yosh: 17 },
    { ism: "Sardor", yosh: 16 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      {/* 1*/}
      <h1>React ga xush kelibsiz!</h1>

      {/*2 */}
      <Header />

      {/* 3 */}
      <Shox name="Bobur" />
      <Shox name="Dilshod" />
      <Shox name="Nuriddin" />

      {/* 4 */}
      <button onClick={() => setText(text === "salom" ? "hayr" : "salom")}>
        Matnni almashtir
      </button>
      <p>{text}</p>

      {/* 5 */}
      <h2>5-amal: Roʻyxat</h2>
      <ul>
        {list.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>

      {/* 6 */}
      <h2>6-amal: Element o‘chirish</h2>
      <button onClick={removeLast}>Oxirgini o‘chir</button>
      <ul>
        {names.map((n, i) => (
          <li key={i}>{n}</li>
        ))}
      </ul>

      {/* 7 */}
        {/* 7 */} 
<h2>7-amal: 3 ta Card component</h2>
<div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
  <Card 
    title="React" 
    img="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" 
    text="React — bu JavaScript kutubxonasi UI yaratish uchun." 
  />
  <Card 
    title="JavaScript" 
    img="https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" 
    text="JS — bu browser va server dasturlash tili." 
  />
  <Card 
    title="CSS" 
    img="https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg" 
    text="CSS — web sahifani bezash uchun ishlatiladi." 
  />
</div>


      {/* 8 */}
      <h2>8-amal: Button component</h2>
      <MyButton btn="Ok" color="lightgreen" />
      <MyButton btn="Cancel" color="lightcoral" />
      <MyButton btn="Next" color="lightblue" />

      {/* 9 */}
      <h2>9-amal: Input preview</h2>
      <input
        type="text"
        placeholder="Nimadir yozing..."
        onChange={(e) => setInput(e.target.value)}
      />
      <p>Jonli matn: {input}</p>

      {/* 10*/}
      <h2>10-amal: O‘quvchilar ro‘yxati (jadval)</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Ism</th>
            <th>Yosh</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={i}>
              <td>{s.ism}</td>
              <td>{s.yosh}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Footer />
    </div>
  );
}

export default App;
