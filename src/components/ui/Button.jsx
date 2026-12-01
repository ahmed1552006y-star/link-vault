export default function Button({
    children,
    type = 'button',
    onClick,
    variant = 'primary',
}) {
    const baseStyles =
        'w-full py-2.5 px-4 font-medium text-body rounded-btn transition-colors cursor-pointer';

    const variants = {
        primary: 'bg-primary text-surface hover:bg-primary-hover',
        outline: 'bg-surface text-text-main border border-border hover:bg-background',
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]}`}
        >
            {children}
        </button>
    );
}