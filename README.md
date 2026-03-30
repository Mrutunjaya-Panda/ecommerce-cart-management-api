# 🛒 E-Commerce Cart Management API

A RESTful API built with **Node.js & Express** to manage shopping cart operations in an e-commerce application.

This project focuses on implementing **cart functionality with secure access and clean architecture (Controller + Model separation)**.

---

## 🚀 Features

### ➕ Add to Cart
GET /api/cart?productId=6&quantity=5

- Add new items to cart  
- Update quantity if item already exists  
- Includes **input validation + JWT authentication**

---

### ❌ Remove from Cart
DELETE /api/cart/:itemId

- Removes item from cart  
- Validates item existence before deletion  

---

## 🔐 Security

- Protected using **JWT Authentication**
- Only authenticated users can modify cart  

---

## 🧠 Key Concepts

- Controller & Model separation  
- Query parameter handling  
- Input validation  
- Token-based authentication  

---

## ⚙️ Tech Stack

- Node.js  
- Express.js  
- JWT  

---

## 📌 Why Cart API Matters

A cart API is a **core component of any e-commerce system**, enabling:
- Adding/removing products  
- Updating quantities  
- Managing user shopping sessions :contentReference[oaicite:0]{index=0}  

It acts as the backbone of the shopping experience, handling user selections dynamically :contentReference[oaicite:1]{index=1}  

---

## 🛒 Why Add & Remove Cart Features Are the Heart of E-Commerce
- 🧩 Core User Action → Adding items to cart represents purchase intent, the most critical step before checkout.
- 🔄 Dynamic Experience → Users constantly modify their cart (add/remove/update), so this feature drives real-time interaction.
- 💰 Direct Impact on Revenue → A smooth cart system reduces friction and increases conversion rates.
-⚡ Session Management → Cart acts as a temporary storage of user choices before final purchase.
- 🔐 User Personalization → Cart is tied to a user, enabling personalized shopping journeys.

## 📌 Summary

This project demonstrates:
- Efficient cart management  
- Secure API design using JWT  
- Real-world e-commerce backend logic  

---

## 👨‍💻 Author

**Mrutunjaya Panda**
