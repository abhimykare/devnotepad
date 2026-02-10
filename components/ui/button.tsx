import * as React from "react"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'outline' | 'ghost' | 'primary'
    size?: 'default' | 'sm' | 'lg' | 'icon'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ variant = 'default', size = 'default', style, onMouseEnter, onMouseLeave, ...props }, ref) => {
        const [isHovered, setIsHovered] = React.useState(false)

        const baseStyles: React.CSSProperties = {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '6px',
            fontSize: '0.875rem',
            fontWeight: 500,
            transition: 'all 0.2s',
            cursor: 'pointer',
            border: 'none',
            outline: 'none',
            fontFamily: 'inherit',
            ...style
        }

        const variantStyles: Record<string, React.CSSProperties> = {
            default: {
                background: isHovered ? 'var(--card-hover)' : 'var(--card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border)',
            },
            outline: {
                background: 'transparent',
                color: isHovered ? 'var(--text-primary)' : 'var(--text-secondary)',
                border: '1px solid var(--border)',
            },
            ghost: {
                background: isHovered ? 'var(--card-hover)' : 'transparent',
                color: isHovered ? 'var(--text-primary)' : 'var(--text-secondary)',
            },
            primary: {
                background: isHovered ? 'var(--primary-hover)' : 'var(--primary)',
                color: 'white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            }
        }

        const sizeStyles: Record<string, React.CSSProperties> = {
            default: {
                padding: '8px 16px',
            },
            sm: {
                padding: '6px 12px',
                fontSize: '0.75rem',
            },
            lg: {
                padding: '10px 20px',
                fontSize: '1rem',
            },
            icon: {
                padding: '8px',
                width: '36px',
                height: '36px',
            }
        }

        const combinedStyles = {
            ...baseStyles,
            ...variantStyles[variant],
            ...sizeStyles[size],
        }

        return (
            <button
                ref={ref}
                style={combinedStyles}
                onMouseEnter={(e) => {
                    setIsHovered(true)
                    onMouseEnter?.(e)
                }}
                onMouseLeave={(e) => {
                    setIsHovered(false)
                    onMouseLeave?.(e)
                }}
                {...props}
            />
        )
    }
)

Button.displayName = "Button"

export { Button }
