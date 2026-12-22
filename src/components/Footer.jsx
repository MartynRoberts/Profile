import ExternalLink from "./UI/ExternalLink";

export default function Footer() {
  return (
    <footer id="footer">
      <span>© {new Date().getFullYear()} Martyn Roberts</span>
      <ExternalLink href="https://github.com/martynroberts/profile">Portfolio source</ExternalLink>
      <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
    </footer>
  );
}
