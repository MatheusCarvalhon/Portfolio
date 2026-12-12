import { motion, type HTMLMotionProps } from 'framer-motion'

export function Card({ className = '', ...props }: HTMLMotionProps<'article'>) {
  return <motion.article className={`min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--panel)] ${className}`} {...props} />
}
