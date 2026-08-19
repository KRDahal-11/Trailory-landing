import './Button.css'

export default function Button({
  children,
  variant = 'primary',
  size = 'default',
  arrow = false,
  href,
  onClick,
  className = '',
  ...props
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    size === 'large' && 'btn--large',
    arrow && 'btn--arrow',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  )
}
