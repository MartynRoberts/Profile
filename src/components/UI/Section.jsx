export default function Section({ id, className = "", children, ref }) {
  return (
    <section
      ref={ref}
      id={id}
      className={`py-12 md:py-16 xl:py-20 ${className}`}
    >
      {children}
    </section>
  );
}
