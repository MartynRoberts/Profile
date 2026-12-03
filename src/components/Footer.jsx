import ExternalLink from "./UI/ExternalLink";
export default function Footer() {
  return (
    <footer id="footer" className="px-6 py-8">
      <p className="text-center">
        View the source code on{" "}
        <ExternalLink
          href="https://github.com/martynroberts/profile"
          className="font-semibold underline-offset-4 hover:underline"
        >
          GitHub
        </ExternalLink>
      </p>
    </footer>
  );
}
