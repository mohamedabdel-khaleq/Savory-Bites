import React from 'react';
import '../styles/index.css';

function Menu() {
  return (
    <div className="menu-page">
      <h1>Our Menu</h1>
      <p>Explore our delicious offerings:</p>
      <ul className="menu-items">
        <li>
        <img src="https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzNjUyOXwwfDF8c2VhcmNofDR8fGJ1cmdlcnxlbnwwfHx8fDE2ODQyOTY2NzM&ixlib=rb-1.2.1&q=80&w=400" alt="Classic Burger" />
          <h3>Classic Burger</h3>
          <p>Juicy beef patty with fresh lettuce, tomato, and cheese.</p>
        </li>
        <li>
        <img src="https://files.oaiusercontent.com/file-Ec92hd6nhdBUDJtwP3P2d7?se=2025-01-27T19%3A51%3A44Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3Db17be67c-7526-4f41-8d94-62afe8d78e8c.webp&sig=rwVkAJJSzC4ZEvaRjUj8D1J9xDSqJDVaeFnW83Tc/d0%3D" alt="Margherita Pizza" />

          <h3>Margherita Pizza</h3>
          <p>Authentic Italian pizza with fresh basil and mozzarella.</p>
        </li>
        <li>
          <img src="https://files.oaiusercontent.com/file-VdtBx8zJgvEZNUCbGb8Rcm?se=2025-01-27T19%3A52%3A44Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3D70dffe80-7053-40da-a2f7-2fbbf3955908.webp&sig=MUWQUWU%2BXMkwpFiXUeU9Lpw1RFACmHCLUHDOv/yFtE4%3D" alt="Caesar Salad" />
          <h3>Caesar Salad</h3>
          <p>Fresh romaine lettuce, parmesan, and Caesar dressing.</p>
        </li>
      </ul>
    </div>
  );
}

export default Menu;
