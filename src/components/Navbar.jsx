const links = ["About", "Education", "Skills", "Contact"];

export default function Navbar() {
  return (
    <nav className="navbar">
      {links.map((link) => (
        <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>
      ))}
    </nav>
  );
}
