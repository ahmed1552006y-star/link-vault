export default function Input({
    label,
    id,
    name,
    type = 'text',
    placeholder = '',
    value,
    onChange,
    required = false,
}) {
    const inputId = id || name;

    return (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label
                    htmlFor={inputId}
                    className="text-body font-medium text-text-main"
                >
                    {label}
                </label>
            )}
            <input
                id={inputId}
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                className="w-full px-3 py-2 bg-surface text-text-main text-body border border-border rounded-input focus:outline-none focus:border-primary transition-colors"
            />
        </div>
    );
}