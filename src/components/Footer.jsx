export default function Footer() {
  return (
    <footer id="footer">
      <span>© {new Date().getFullYear()} Martyn Roberts</span>
      <a href="https://github.com/martynroberts/profile">Portfolio source</a>
      <a href="#header">Back to top <span aria-hidden="true">↑</span></a>
    </footer>
  );
}
