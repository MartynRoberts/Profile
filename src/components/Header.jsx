export default function Header({ homePrefix }) {
  return (
    <header id="header">
      <a href="/">Martyn Roberts</a>
      <nav aria-label="Main">
        {["Work", "Experience", "About", "Contact"].map(label => (
          <a key={label} href={homePrefix + "#" + label.toLowerCase()}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
