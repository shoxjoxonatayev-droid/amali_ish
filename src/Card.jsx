import React from "react";

function Card({ title, img, text }) {
  return (
    <div style={{
      border: "1px solid gray",
      padding: "10px",
      margin: "10px",
      borderRadius: "8px",
      width: "250px",
      textAlign: "center"
    }}>
      <img src={img} alt={title} style={{ width: "100%", borderRadius: "5px" }} />
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

export default Card;
