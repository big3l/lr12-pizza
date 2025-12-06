import pizzaImg from './images/pizza.png';
import React, { useState } from 'react';
import './Pizzacard.css';

function Pizzacard() {
  const [count, setCount] = useState(0);

  function handleMinus() {
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  }

  function handlePlus() {
    setCount((prev) => prev + 1);
  }

  return (
    <div className="pizza-card">
      <img
        className="pizza-image"
        src={pizzaImg}
        alt="Пицца"
      />
      <h2 className="pizza-title">Сырная пицца</h2>
      <p className="pizza-desc">Вкусная пицца с сыром и томатами.</p>
      <p className="pizza-price">Цена: 500 ₽</p>

      <div className="pizza-controls">
        <button className="pizza-btn" onClick={handleMinus}>
          −
        </button>
        <span className="pizza-count">{count}</span>
        <button className="pizza-btn" onClick={handlePlus}>
          +
        </button>
      </div>

      <p className="pizza-total">
        Итого: {count} шт.
      </p>
    </div>
  );
}

export default Pizzacard;