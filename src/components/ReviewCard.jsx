export default function ReviewCard({
  title = "Recent Review",
  children,
  author,
}) {
  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-3 flex items-center gap-1 text-yellow-400">
        {"★★★★★".split("").map((star, index) => (
          <span key={index}>{star}</span>
        ))}
      </div>

      <h3 className="text-lg font-bold text-gray-900">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-gray-600">
        {children}
      </p>

      {author && (
        <p className="mt-4 text-xs font-semibold text-gray-400">
          — {author}
        </p>
      )}
    </article>
  );
}