export default function Input({ label, id, ...props }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} required {...props} />
    </div>
  );
}
