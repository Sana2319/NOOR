
import { useEffect, useState } from "react";
import { ShoppingBag, X, Plus, Minus, ArrowRight } from "lucide-react";

const API = "http://127.0.0.1:8000/api/";

export default function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [variant, setVariant] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [error, setError] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
const [isRegister, setIsRegister] = useState(false);
const [user, setUser] = useState(localStorage.getItem("username") || "");
const [authError, setAuthError] = useState("");
const [ordersOpen, setOrdersOpen] = useState(false);
const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState(
    () => JSON.parse(localStorage.getItem("cart") || "[]")
  );

  useEffect(() => {
    Promise.all([
      fetch(API + "products/").then(r => {
        if (!r.ok) throw new Error();
        return r.json();
      }),
      fetch(API + "categories/").then(r => {
        if (!r.ok) throw new Error();
        return r.json();
      })
    ])
      .then(([p, c]) => {
        setProducts(p);
        setCategories(c);
      })
      .catch(() => setError("Unable to connect to backend."));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const filtered = products.filter(
    p => category === "All" || p.category_name === category
  );

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.qty, 0
  );

  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  function addToCart() {
    if (!variant || variant.stock === 0) return;

    setCart(prev => {
      const existing = prev.find(i => i.id === variant.id);

      if (existing) {
        return prev.map(i =>
          i.id === variant.id
            ? { ...i, qty: Math.min(i.qty + 1, variant.stock) }
            : i
        );
      }

      return [...prev, {
        id: variant.id,
        name: selected.name,
        price: selected.price,
        image: selected.image,
        color: variant.color,
        size: variant.size,
        stock: variant.stock,
        qty: 1
      }];
    });

    setSelected(null);
    setCartOpen(true);
  }

  function updateQty(id, change) {
    setCart(prev =>
      prev.map(i =>
        i.id === id
          ? { ...i, qty: Math.min(i.qty + change, i.stock) }
          : i
      ).filter(i => i.qty > 0)
    );
  }
  async function placeOrder(e) {
  e.preventDefault();
  setPlacingOrder(true);
  setOrderError("");

  const form = new FormData(e.target);

  const payload = {
    name: form.get("name"),
    email: form.get("email"),
    phone: form.get("phone"),
    address: form.get("address"),
    payment_method: form.get("payment_method"),
    items: cart.map(item => ({
      variant: item.id,
      quantity: item.qty
    }))
  };

  try {
    const response = await fetch(API + "orders/", {
      method: "POST",
      headers: {
  "Content-Type": "application/json",
  Authorization: "Token " + localStorage.getItem("token")
},
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(JSON.stringify(data));
    }

    setCart([]);
    setCheckoutOpen(false);
    setCartOpen(false);

    alert(`Order #${data.id} placed successfully!`);

    fetch(API + "products/")
      .then(r => r.json())
      .then(setProducts)
      .catch(console.error);

  } catch (err) {
    setOrderError(err.message);
  } finally {
    setPlacingOrder(false);
  }
}

async function handleAuth(e) {
  e.preventDefault();
  setAuthError("");

  const form = Object.fromEntries(new FormData(e.target));

  try {
    const res = await fetch(
      API + "auth/" + (isRegister ? "register/" : "login/"),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      }
    );

    const data = await res.json();

    if (!res.ok || !data.token) {
  throw new Error(data.error || "Authentication token missing");
}

    localStorage.setItem("token", data.token);
    localStorage.setItem("username", form.username);

    setUser(form.username);
setAuthOpen(false);

if (cart.length > 0) {
  setCheckoutOpen(true);
}
  } catch (err) {
    setAuthError(err.message);
  }
}

async function logout() {
  try {
    const res = await fetch(API + "auth/logout/", {
      method: "POST",
      headers: {
        Authorization: "Token " + localStorage.getItem("token")
      }
    });

    if (!res.ok && res.status !== 401)
      throw new Error("Logout failed");

    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUser("");
  } catch (err) {
    alert(err.message);
  }
}
async function showOrders() {
  try {
    const res = await fetch(API + "my-orders/", {
      headers: {
        Authorization: "Token " + localStorage.getItem("token")
      }
    });

    if (!res.ok) throw new Error("Please login again");

    setOrders(await res.json());
    setOrdersOpen(true);
  } catch (err) {
    alert(err.message);
  }
}

  return (
    <>
      <div className="announcement">
        Timeless modesty. Effortless elegance.
      </div>

      <header>
        <a href="#" className="logo">NOOR.</a>

        <nav>
          <a href="#">Home</a>
          <a href="#collection">Collection</a>
          <a href="#about">About</a>
          {user && <button onClick={showOrders}>My Orders</button>}
          {user ? (
  <button onClick={logout}>
    {user} | Logout
  </button>
) : (
  <button onClick={() => {
    setAuthError("");
    setAuthOpen(true);
  }}>
    Login
  </button>
)}
        </nav>

        <button className="bag" onClick={() => setCartOpen(true)}>
          <ShoppingBag size={22} /> ({count})
        </button>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">THE MODEST COLLECTION</span>
          <h1>Elegance in<br />every layer.</h1>
          <p>
            Discover thoughtfully curated modest fashion,
            designed for comfort, confidence and individuality.
          </p>
          <a href="#collection" className="primary">
            Explore Collection <ArrowRight size={18} />
          </a>
        </div>

        <div className="hero-art">
  <img src="/images/hero.png" alt="NOOR Modest Collection" />
</div>
      </section>

      <section id="collection" className="collection">
        <span className="eyebrow">CURATED FOR YOU</span>
        <h2>Our Collection</h2>

        <div className="filters">
          {["All", ...categories.map(c => c.name)].map(c => (
            <button
              key={c}
              className={category === c ? "active" : ""}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {error && <p>{error}</p>}

        <div className="product-grid">
          {filtered.map(p => (
            <article key={p.id} className="product-card">
              <div className="product-image">
                {p.image
                  ? <img src={p.image} alt={p.name} />
                  : <span>NOOR.</span>}
              </div>

              <small>{p.category_name}</small>
              <h3>{p.name}</h3>
              <p>₹{Number(p.price).toFixed(2)}</p>

              <button className="outline" onClick={() => {
                setSelected(p);
                setVariant(p.variants.find(v => v.stock > 0) || null);
              }}>
                View Product
              </button>
            </article>
          ))}
        </div>

        {!filtered.length && !error && (
          <p>No products available in this collection.</p>
        )}
      </section>

      <section id="about" className="about">
        <span className="eyebrow">OUR PHILOSOPHY</span>
        <h2>Modesty meets modernity.</h2>
        <p>
          At NOOR, we believe personal style and modesty
          belong together. Discover pieces designed to make
          every day feel effortlessly elegant.
        </p>
      </section>

      <footer>
        <h2>NOOR.</h2>
        <p>Timeless modest fashion.</p>
        <small>© {new Date().getFullYear()} NOOR. All rights reserved.</small>
      </footer>

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}>
              <X />
            </button>

            <div className="product-image">
              {selected.image
                ? <img src={selected.image} alt={selected.name} />
                : <span>NOOR.</span>}
            </div>

            <h2>{selected.name}</h2>
            <p>{selected.description}</p>
            <p>Fabric: {selected.fabric}</p>
            <h3>₹{selected.price}</h3>

            <label>Select colour and size</label>

            <div className="filters">
              {selected.variants.map(v => (
                <button
                  key={v.id}
                  disabled={!v.stock}
                  className={variant?.id === v.id ? "active" : ""}
                  onClick={() => setVariant(v)}
                >
                  {v.color} / {v.size}
                </button>
              ))}
            </div>

            <small>{variant ? `${variant.stock} available` : "Out of stock"}</small>

            <button className="primary full"
              disabled={!variant}
              onClick={addToCart}>
              Add to Bag
            </button>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart" onClick={e => e.stopPropagation()}>
            <button className="close" onClick={() => setCartOpen(false)}>
              <X />
            </button>

            <h2>Shopping Bag ({count})</h2>

            {!cart.length && <p>Your bag is empty.</p>}

            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <h3>{item.name}</h3>
                <small>{item.color} / {item.size}</small>
                <p>₹{(item.price * item.qty).toFixed(2)}</p>

                <div className="quantity">
                  <button onClick={() => updateQty(item.id, -1)}>
                    <Minus size={16} />
                  </button>
                  {item.qty}
                  <button onClick={() => updateQty(item.id, 1)}>
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            ))}

            <h3>Total: ₹{total.toFixed(2)}</h3>

            <button className="primary full"
              disabled={!cart.length}
              onClick={() => {
  setCartOpen(false);
  setOrderError("");

  const token = localStorage.getItem("token");

  if (!user || !token || token.length !== 40) {
    setCheckoutOpen(false);
    setAuthOpen(true);
    return;
  }

  setCheckoutOpen(true);
}}>
              Checkout
            </button>
          </aside>
        </div>
      )}
      {checkoutOpen && (
  <div className="overlay">
    <div className="modal">
      <button
  type="button"
  className="close"
  onClick={() => setCheckoutOpen(false)}
>
  <X />
</button>

      <h2>Checkout</h2>

      <form className="checkout-form" onSubmit={placeOrder}>
        <label>Full Name</label>
        <input name="name" required maxLength={150} />

        <label>Email</label>
        <input name="email" type="email" required />

        <label>Phone Number</label>
        <input name="phone" type="tel" required maxLength={20} />

        <label>Delivery Address</label>
        <textarea name="address" rows="4" required />

        <div className="order-summary">
          <p>Items: {count}</p>
          <h3>Total: ₹{total.toFixed(2)}</h3>
          <p>Payment: <label>Payment Method</label>

<select name="payment_method" required>
  <option value="COD">Cash on Delivery</option>
  <option value="ONLINE">Online Payment (Demo)</option>
</select></p>
        </div>

        {orderError && (
          <p style={{ color: "red" }}>{orderError}</p>
        )}

        <button className="primary full"
          disabled={placingOrder || !cart.length}
          type="submit">
          {placingOrder ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </div>
  </div>
)}

{authOpen && (
  <div className="overlay">
    <div className="modal auth-modal">
      <button className="close" onClick={() => setAuthOpen(false)}>
        <X />
      </button>

      <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>

      <form className="checkout-form" onSubmit={handleAuth}>
        <label>Username</label>
        <input name="username" required />

        {isRegister && (
          <>
            <label>Email</label>
            <input name="email" type="email" required />
          </>
        )}

        <label>Password</label>
        <input name="password" type="password" required />

        {authError && <p style={{color: "red"}}>{authError}</p>}

        <button className="primary full" type="submit">
          {isRegister ? "Register" : "Login"}
        </button>
      </form>

      <button className="auth-switch" onClick={() => {
        setIsRegister(!isRegister);
        setAuthError("");
      }}>
        {isRegister
          ? "Already registered? Login"
          : "New customer? Create account"}
      </button>
    </div>
  </div>
)}

{ordersOpen && (
  <div className="overlay">
    <div className="modal">
      <button className="close"
        onClick={() => setOrdersOpen(false)}>
        <X />
      </button>

      <h2>My Orders</h2>

      {!orders.length && <p>No orders yet.</p>}

      {orders.map(order => (
        <div className="cart-item" key={order.id}>
          <h3>Order #{order.id}</h3>
          <p>Amount: ₹{order.total}</p>
          <p>Status: {order.status}</p>
          <p>Payment: {order.payment_method === "COD"
  ? "Cash on Delivery" : "Online Payment (Demo)"}</p>

<p>Payment Status: {order.payment_status}</p>

{order.payment_id && (
  <small>Transaction ID: {order.payment_id}</small>
)}
          <small>
            {new Date(order.created_at).toLocaleDateString()}
          </small>
        </div>
      ))}
    </div>
  </div>
)}
    </>
  );
}
