export default function Card({ title, children, footer }) {
  return (
    <div className="bg-white rounded-xl shadow-soft p-6">
      {title && <h2 className="text-lg font-semibold mb-4">{title}</h2>}
      <div>{children}</div>
      {footer && <div className="mt-4">{footer}</div>}
    </div>
  );
}
