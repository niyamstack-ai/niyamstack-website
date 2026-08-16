type LogoProps = {
  className?: string
  variant?: "lockup" | "mark" | "icon"
}

const sources = {
  lockup: "/brand/lockup-white.png",
  mark: "/brand/mark-blue.png",
  icon: "/brand/icon-app.png",
} as const

export function Logo({ className = "h-10", variant = "lockup" }: LogoProps) {
  return (
    <img
      src={sources[variant]}
      alt="Niyamstack Technologies"
      className={`object-contain object-left ${className}`}
    />
  )
}
