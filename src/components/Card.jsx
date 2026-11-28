// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
export default function Card({ children, className = "" }) {
  return <section className={`card ${className}`}>{children}</section>;
}