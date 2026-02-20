export default function ProductCard({ item, addToCart }) {
  return (
    <div className="card">
      <img src={'https://picsum.photos{item.id}'} alt="prod" style={{width: '100%', borderRadius: '5px'}} />
      <h3>{item.name}</h3>
      <p>₹{item.price}</p>
      <button className="btn" onClick={() => addToCart(item)}>Add to Cart</button>
    </div>
  );
}