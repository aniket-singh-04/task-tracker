export default function Button({ children, variant = 'primary', ...props }) {
  const base =
    'px-4 py-2 rounded-xl font-medium transition active:scale-[0.98]'

  const styles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    ghost: 'bg-slate-100 hover:bg-slate-200',
    danger: 'bg-red-100 text-red-600 hover:bg-red-200',
  }

  return (
    <button className={`${base} ${styles[variant]}`} {...props}>
      {children}
    </button>
  )
}