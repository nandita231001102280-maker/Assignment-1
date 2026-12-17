// Reusable wrapper used by every content section
export default function Section({ id, heading, children }) {
  return (
    <section id={id} className="section">
      <h2>{heading}</h2>
      <div>{children}</div>
    </section>
  );
}
