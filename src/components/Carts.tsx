interface Props {
  cartItems: string[];
  onClear: () => void;
  onRemove: (cartItem: string) => void;
}
const Carts = ({ cartItems, onClear, onRemove }: Props) => {
  return (
    <>
      <div>Carts</div>
      <ul>
        {cartItems.map((cartItem) => (
          <li key={cartItem}>
            {cartItem}
            <button onClick={() => onRemove(cartItem)}>Remove</button>
          </li>
        ))}
      </ul>

      <button onClick={onClear}>Clear</button>
    </>
  );
};

export default Carts;
