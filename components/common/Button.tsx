import type { ButtonProps } from '../../interfaces';

const base =
    'inline-flex items-center justify-center rounded-2xl font-medium transition-colors ' +
    'focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary: 'bg-black text-white hover:bg-black/90 focus:ring-black',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-300',
    ghost: 'bg-transparent border border-gray-300 text-gray-900 hover:bg-gray-50 focus:ring-gray-300',
};

const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
};

export default function Button({
    variant = 'primary',
    size = 'md',
    type = 'button',
    className = '',
    onClick,
    children,
}: ButtonProps) {
    const classes = [base, variants[variant], sizes[size], className].join(' ');
    return (
        <button type={type} className={classes} onClick={onClick}>
        {children}
        </button>
    );
}
