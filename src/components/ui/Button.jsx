import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-accent text-white hover:bg-accent/90',
  secondary: 'bg-accent-secondary text-bg hover:bg-accent-secondary/90',
  ghost: 'bg-transparent text-text-primary border border-text-secondary/30 hover:border-accent hover:text-accent',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center rounded-lg font-medium transition-colors duration-200 cursor-pointer focus-accent ${variants[variant]} ${sizes[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
