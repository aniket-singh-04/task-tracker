export default function PageContainer({ children }) {
  return (
    <main className="relative mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="pointer-events-none absolute -left-32 top-0 -z-10 h-72 w-72 rounded-full bg-indigo-200/45 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-56 -z-10 h-80 w-80 rounded-full bg-cyan-200/35 blur-3xl" />
      {children}
    </main>
  )
}
