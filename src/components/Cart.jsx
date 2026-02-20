export default function Cart({ items, remove }) {
  const total = items.reduce((acc, curr) => acc + curr.price, 0);
  return (
    <div className="cart-section">
      <h2>Your Shopping Bag</h2>
      {items.length === 0 ? <p>Bag is empty!</p> : (
        items.map((item, index) => (
          <div key={index} style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
            <span>{item.name} - ₹{item.price}</span>
            <button onClick={() => remove(index)} style={{color: 'red', border: 'none', cursor: 'pointer'}}>Remove</button>
          </div>
        ))
      )}
      <hr />
      <h3>Total Amount: ₹{total}</h3>
    </div>
  );
}