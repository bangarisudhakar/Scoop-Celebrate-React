import React, { useState } from "react";

const initialProducts = [
  { id: 1, name: "Chocolate Delight", price: 99, emoji: "🍫", description: "Rich chocolate ice cream" },
  { id: 2, name: "Strawberry Bliss", price: 89, emoji: "🍓", description: "Fresh strawberry flavour" },
  { id: 3, name: "Vanilla Dream", price: 79, emoji: "🍦", description: "Classic creamy vanilla" },
  { id: 4, name: "Mango Magic", price: 109, emoji: "🥭", description: "Sweet mango happiness" },
  { id: 5, name: "Butterscotch Crunch", price: 119, emoji: "🍨", description: "Crunchy butterscotch scoops" },
  { id: 6, name: "Blueberry Love", price: 129, emoji: "🫐", description: "Delicious blueberry ice cream" }
];

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("scoopUser") || "null"));
  const [cart, setCart] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem("scoopOrders") || "[]"));
  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem("scoopProducts") || "null") || initialProducts);

  function register(e) {
    e.preventDefault();
    const account = { name, email, password };
    localStorage.setItem("scoopUser", JSON.stringify(account));
    setUser(account);
    setPage("dashboard");
    alert("Registration successful! Welcome to Scoop Celebrate.");
  }

  function login(e) {
    e.preventDefault();
    if (email === "admin@scoop.com" && password === "admin123") {
      setUser({ name: "Administrator", email, role: "admin" });
      setPage("admin");
      return;
    }
    const account = JSON.parse(localStorage.getItem("scoopUser") || "null");
    if (account && account.email === email && account.password === password) {
      setUser(account);
      setPage("dashboard");
    } else {
      alert("Account not found or incorrect password. Please register first.");
    }
  }

  function logout() {
    setUser(null);
    setPage("home");
    setEmail("");
    setPassword("");
  }

  function addToCart(product) {
    setCart(old => [...old, product]);
    alert(product.name + " added to cart!");
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  function saveProducts(next) { setProducts(next); localStorage.setItem("scoopProducts", JSON.stringify(next)); }
  function addProduct() {
    const name = prompt("Enter product name:"); if (!name) return;
    const price = Number(prompt("Enter product price:")); if (!Number.isFinite(price) || price <= 0) return alert("Enter a valid price.");
    const next = [...products, { id: Date.now(), name, price, emoji: "??", description: "Delicious ice cream" }]; saveProducts(next);
  }
  function editProduct(p) {
    const name = prompt("Product name:", p.name); if (!name) return;
    const price = Number(prompt("Product price:", p.price)); if (!Number.isFinite(price) || price <= 0) return alert("Enter a valid price.");
    saveProducts(products.map(x => x.id === p.id ? { ...x, name, price } : x));
  }
  function deleteProduct(id) { if (confirm("Delete this product?")) saveProducts(products.filter(p => p.id !== id)); }
  function updateOrder(id, status) {
    const next = orders.map(o => o.id === id ? { ...o, status } : o); setOrders(next); localStorage.setItem("scoopOrders", JSON.stringify(next));
  }

  function placeOrder(e) {
    e.preventDefault();
    if (!user) {
      alert("Please login before placing an order.");
      setPage("login");
      return;
    }
    if (cart.length === 0) {
      alert("Your cart is empty.");
      setPage("products");
      return;
    }
    const order = {
      id: "SC" + Date.now(),
      customer: user.name,
      phone,
      address,
      items: [...cart],
      total,
      date: new Date().toLocaleString(),
      status: "Confirmed",
      payment: "Demo payment"
    };
    const updated = [order, ...orders];
    setOrders(updated);
    localStorage.setItem("scoopOrders", JSON.stringify(updated));
    setCart([]);
    setPage("orders");
    alert("Your order has been placed successfully!");
  }

  return (
    <div>
      <header className="navbar">
        <div className="logo" onClick={() => setPage("home")}>🍦 Scoop <span>Celebrate</span></div>
        <nav>
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("products")}>Products</button>
          <button onClick={() => setPage("login")}>Admin</button>
          <button onClick={() => setPage("cart")}>Cart ({cart.length})</button>
          {user ? (
            <>
              <button onClick={() => setPage("dashboard")}>Dashboard</button>
              <button onClick={() => setPage("orders")}>My Orders</button>
              <button className="nav-cta" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => setPage("login")}>Login</button>
              <button className="nav-cta" onClick={() => setPage("register")}>Sign Up</button>
            </>
          )}
        </nav>
      </header>

      {page === "home" && (
        <main>
          <section className="hero">
            <div className="hero-content">
              <p className="eyebrow">✨ A LITTLE MORE JOY, EVERY DAY</p>
              <h1>Make every moment <span>worth celebrating.</span></h1>
              <p className="intro">Welcome to Scoop Celebrate — a fresh space for bright ideas, happy moments, and delicious ice cream.</p>
              <button className="primary" onClick={() => setPage("products")}>Explore Products →</button>
              <button className="secondary" onClick={() => setPage("register")}>Join us</button>
            </div>
            <div className="hero-art">
              <div className="big-scoop">🍨</div>
              <div className="art-note">Good times<br/>start here!</div>
              <div className="sparkle">✦</div>
            </div>
          </section>
          <section className="welcome">
            <h2>Life is sweeter with a scoop!</h2>
            <p>Discover your favourite flavours and celebrate every little moment.</p>
            <button className="primary" onClick={() => setPage("products")}>View our flavours</button>
          </section>
        </main>
      )}

      {page === "login" && (
        <section className="auth-section">
          <form className="auth-card" onSubmit={login}>
            <div className="auth-icon">🍦</div>
            <h2>Welcome Back!</h2>
            <p>Login to your Scoop Celebrate account.</p>
            <label>Email address</label>
            <input type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} required />
            <label>Password</label>
            <input type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} required />
            <button className="primary full">Login</button>
            <p>Don't have an account? <a onClick={() => setPage("register")}>Register here</a></p>
          </form>
        </section>
      )}

      {page === "register" && (
        <section className="auth-section">
          <form className="auth-card" onSubmit={register}>
            <div className="auth-icon">🎉</div>
            <h2>Create Account</h2>
            <p>Join the Scoop Celebrate family!</p>
            <label>Full name</label>
            <input placeholder="Enter your name" value={name} onChange={e => setName(e.target.value)} required />
            <label>Email address</label>
            <input type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} required />
            <label>Password</label>
            <input type="password" minLength="6" placeholder="At least 6 characters" value={password} onChange={e => setPassword(e.target.value)} required />
            <button className="primary full">Create Account</button>
            <p>Already registered? <a onClick={() => setPage("login")}>Login here</a></p>
          </form>
        </section>
      )}

      {page === "products" && (
        <section className="content-section">
          <p className="eyebrow">MADE FOR HAPPY MOMENTS</p>
          <h1>Our Delicious Flavours</h1>
          <p>Find your new favourite scoop!</p>
          <div className="products-grid">
            {products.map(product => (
              <article className="product-card" key={product.id}>
                <div className="product-emoji">{product.emoji}</div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <h3>₹{product.price}</h3>
                <button className="primary" onClick={() => addToCart(product)}>Add to Cart</button>
              </article>
            ))}
          </div>
        </section>
      )}

      {page === "cart" && (
        <section className="content-section">
          <h1>Your Shopping Cart 🛒</h1>
          {cart.length === 0 ? <p>Your cart is empty. Explore our delicious flavours!</p> : (
            <>
              {cart.map((item, index) => (
                <div className="cart-item" key={index}>
                  <span>{item.emoji} {item.name}</span>
                  <span>₹{item.price}</span>
                  <button onClick={() => setCart(old => old.filter((_, i) => i !== index))}>Remove</button>
                </div>
              ))}
              <h2 className="total">Total: ₹{total}</h2>
              <button className="primary" onClick={() => setPage("checkout")}>Proceed to Checkout →</button>
            </>
          )}
        </section>
      )}

      {page === "checkout" && (
        <section className="content-section">
          <h1>Complete Your Order 🛍️</h1>
          <div className="auth-card checkout-card">
            <h2>Delivery Details</h2>
            <form onSubmit={placeOrder}>
              <label>Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" required />
              <label>Phone Number</label>
              <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="10-digit phone number" pattern="[0-9]{10}" required />
              <label>Delivery Address</label>
              <textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="House number, street, city, PIN code" required />
              <h3>Order Total: ₹{total}</h3>
              <p>Payment method: Demo payment (college project)</p>
              <button className="primary full" type="submit">Confirm Order</button>
            </form>
          </div>
        </section>
      )}

      {page === "orders" && (
        <section className="content-section">
          <h1>My Orders 📦</h1>
          {!orders.length ? <p>No orders yet. Explore our products!</p> : orders.map(order => (
            <article className="order-card" key={order.id}>
              <h3>Order #{order.id}</h3>
              <p>Date: {order.date}</p>
              <p>Customer: {order.customer}</p>
              <p>Phone: {order.phone}</p>
              <p>Delivery: {order.address}</p>
              <p>Items: {order.items.map(item => item.name).join(", ")}</p>
              <h3>Total: ₹{order.total}</h3>
              <p className="order-status">Status: {order.status}</p>
              <p>Payment: {order.payment}</p>
            </article>
          ))}
          <button className="primary" onClick={() => setPage("products")}>Continue Shopping</button>
        </section>
      )}
      {page === "dashboard" && (
        <section className="content-section dashboard">
          <div className="dashboard-icon">👋</div>
          <p className="eyebrow">YOUR SCOOP CELEBRATE SPACE</p>
          <h1>Welcome, {user?.name}!</h1>
          <p>We're happy to have you here.</p>
          <div className="dashboard-grid">
            <div><h2>🍨</h2><h3>Explore Flavours</h3><button className="primary" onClick={() => setPage("products")}>Shop Now</button></div>
            <div><h2>🛒</h2><h3>Your Cart</h3><p>{cart.length} items</p><button className="primary" onClick={() => setPage("cart")}>View Cart</button></div>
          </div>
        </section>
      )}

      {page === "admin" && user?.role === "admin" && (
        <section className="content-section">
          <p className="eyebrow">SCOOP CELEBRATE MANAGEMENT</p>
          <h1>Admin Dashboard</h1>
          <div className="dashboard-grid">
            <div><h2>{products.length}</h2><h3>Total Products</h3></div>
            <div><h2>{orders.length}</h2><h3>Total Orders</h3></div>
            <div><h2>{orders.filter(o => o.status === "Confirmed").length}</h2><h3>Confirmed Orders</h3></div>
          </div>
          <h2>Product Management</h2>
          <button className="primary" onClick={addProduct}>+ Add Product</button>
          {products.map(p => (
            <article key={p.id} className="order-card">
              <h3>{p.emoji} {p.name} — ?{p.price}</h3>
              <button onClick={() => editProduct(p)}>Edit</button>
              <button onClick={() => deleteProduct(p.id)}>Delete</button>
            </article>
          ))}
          <h2>Customer Orders</h2>
          {orders.length === 0 && <p>No orders received yet.</p>}
          {orders.map(o => (
            <article key={o.id} className="order-card">
              <h3>Order {o.id} — {o.customer}</h3>
              <p>Phone: {o.phone} | Total: ?{o.total}</p>
              <p>Address: {o.address}</p>
              <p>Items: {o.items.map(i => i.name).join(", ")}</p>
              <p>Status: {o.status}</p>
              <button onClick={() => updateOrder(o.id, "Confirmed")}>Confirm</button>
              <button onClick={() => updateOrder(o.id, "Preparing")}>Preparing</button>
              <button onClick={() => updateOrder(o.id, "Delivered")}>Delivered</button>
              <button onClick={() => updateOrder(o.id, "Cancelled")}>Cancel</button>
            </article>
          ))}
          <button className="secondary" onClick={() => setPage("home")}>Back to Website</button>
        </section>
      )}
      <footer>
        <h2>🍦 Scoop Celebrate</h2>
        <p>Made for moments big and small.</p>
        <p>© 2026 Scoop Celebrate. All rights reserved.</p>
      </footer>
    </div>
  );
}


