import React, { useState } from "react";
import "./Counter.css";

const Counter = () => {
  const [balance, setBalance] = useState(0);
  const [value, setValue] = useState("");
const [select, setSelect] = useState("ChatGPT Plus");
const [history, setHistory] = useState([]);


const handlePlus = () => {
  setBalance((prev) => prev + value);

};
const handleMinus = () => {
setBalance((prev) => prev - value); 
setHistory(prev => [...prev, 
  {
    type:true, 
    target: select,
     amount: value,
    date: new Date().toLocaleString("hy-AM", {timeZone: "Asia/Yerevan"})}
  ]
)
};

  return (
    <div className="container">
      <div className="bank">
        <h3 className="user">Arman Melqonyan</h3>
        <h1 className="balance">
          {balance}
          <span>&#1423;</span>
        </h1>
        <div className="select_group">
           <input
          type="number"
          value={value}
          onChange={(e) => setValue(+(e.target.value))}
          min={0}
          className="input"
          placeholder="Enter amount"/>
        <select className="select" value={select} onChange={(e) => setSelect((e.target.value))}>
          <option value="ChatGpt Plus">ChatGpt Plus</option>
          <option value="Telegram Premium">Telegram Premium</option>
          <option value="Chess.com Platinium">Chess.com Platinium</option>
          <option value="Yandex Plus">Yandex Plus</option>
        </select>
        </div>
       
        <div className="btn_group">
          <button
            onClick={handlePlus}
            className="btn plus">Deposit</button>
          <button onClick={handleMinus}className="btn minus">Withdraw</button>
        </div>
      </div>
      <div className="history">
        {
          history.map((h, i) => {
            return(
              <div className="item" key={i}>
          <time datetime="2025-09-01"
            className="date">{h.date}</time>
            <div className="target">{h.target}</div>
            <div className={`amount ${h.type ? "plus" : "minus"}`}>{h.type ? "+" : "-"}{h.amount}&#1423;</div>
        </div>
            )
          })
        }
      </div>
    </div>
  );
};

export default Counter;
