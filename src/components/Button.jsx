// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
export default function Button({ children, onClick, type = "button", variant = "primary", disabled = false }) {
  return (
    <button className={`button ${variant}`} type={type} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}