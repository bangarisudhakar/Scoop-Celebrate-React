$path = ".\src\App.jsx"
$c = Get-Content $path -Raw

$c = $c.Replace("const products = [", "const initialProducts = [")

$c = $c.Replace(
'  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem("scoopOrders") || "[]"));',
'  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem("scoopOrders") || "[]"));' + "`r`n" +
'  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem("scoopProducts") || "null") || initialProducts);'
)

$c = $c.Replace(
'    const account = JSON.parse(localStorage.getItem("scoopUser") || "null");',
'    if (email === "admin@scoop.com" && password === "admin123") {' + "`r`n" +
'      setUser({ name: "Administrator", email, role: "admin" });' + "`r`n" +
'      setPage("admin");' + "`r`n" +
'      return;' + "`r`n" +
'    }' + "`r`n" +
'    const account = JSON.parse(localStorage.getItem("scoopUser") || "null");'
)

$c = $c.Replace(
'  const total = cart.reduce((sum, item) => sum + item.price, 0);',
'  const total = cart.reduce((sum, item) => sum + item.price, 0);' + "`r`n" +
'  function saveProducts(next) { setProducts(next); localStorage.setItem("scoopProducts", JSON.stringify(next)); }' + "`r`n" +
'  function addProduct() {' + "`r`n" +
'    const name = prompt("Enter product name:"); if (!name) return;' + "`r`n" +
'    const price = Number(prompt("Enter product price:")); if (!Number.isFinite(price) || price <= 0) return alert("Enter a valid price.");' + "`r`n" +
'    const next = [...products, { id: Date.now(), name, price, emoji: "??", description: "Delicious ice cream" }]; saveProducts(next);' + "`r`n" +
'  }' + "`r`n" +
'  function editProduct(p) {' + "`r`n" +
'    const name = prompt("Product name:", p.name); if (!name) return;' + "`r`n" +
'    const price = Number(prompt("Product price:", p.price)); if (!Number.isFinite(price) || price <= 0) return alert("Enter a valid price.");' + "`r`n" +
'    saveProducts(products.map(x => x.id === p.id ? { ...x, name, price } : x));' + "`r`n" +
'  }' + "`r`n" +
'  function deleteProduct(id) { if (confirm("Delete this product?")) saveProducts(products.filter(p => p.id !== id)); }' + "`r`n" +
'  function updateOrder(id, status) {' + "`r`n" +
'    const next = orders.map(o => o.id === id ? { ...o, status } : o); setOrders(next); localStorage.setItem("scoopOrders", JSON.stringify(next));' + "`r`n" +
'  }'
)

$c = $c.Replace(
'          <button onClick={() => setPage("products")}>Products</button>',
'          <button onClick={() => setPage("products")}>Products</button>' + "`r`n" +
'          <button onClick={() => setPage("login")}>Admin</button>'
)

$admin = @"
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
"@

if (-not $c.Contains('{page === "admin"')) {
  $c = $c.Replace("      <footer>", $admin + "`r`n      <footer>")
}

Set-Content -Path $path -Value $c -Encoding UTF8
Write-Host "Admin panel code added." -ForegroundColor Green
