import type { ComponentPropsWithoutRef } from 'react'

export function Button({ className = '', type = 'button', ...props }: ComponentPropsWithoutRef<'button'>) {
  return <button type={type} className={`inline-flex min-h-11 items-center justify-center rounded-lg px-3 transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${className}`} {...props} />
}
