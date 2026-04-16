'use client'
export function Alert({ children, tone }) {
  const styles = tone === 'error'
    ? 'border-rose-200 bg-rose-50 text-rose-700'
    : 'border-emerald-200 bg-emerald-50 text-emerald-700'

  return <div className={`mt-4 rounded-[1.3rem] border px-4 py-3 text-sm ${styles}`}>{children}</div>
}
