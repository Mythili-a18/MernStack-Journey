function Button({ children, onClick }) {
  return (
    <button className="luxury-btn" onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;