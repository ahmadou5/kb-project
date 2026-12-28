"use client"

import { motion } from "framer-motion"

export default function Error({
  error,
  reset,
}: { error: Error; reset: () => void }) {
  return (
    <motion.div>
      <h2 className="text-2xl font-bold mb-6">Something went wrong</h2>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        An unexpected error occurred. Please try again.
      </p>
      <button onClick={reset}>Try again</button>
    </motion.div>
  )
}