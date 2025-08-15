export default function Button({ className = "add-to-cart-button-secondary", children, ...props }) {
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}


