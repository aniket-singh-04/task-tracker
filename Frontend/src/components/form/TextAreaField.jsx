export default function TextAreaField({ label, ...props }) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="text-sm font-semibold text-slate-700">
          {label}
        </label>
      )}

      <textarea
        {...props}
        className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  )
}