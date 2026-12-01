import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-section">
            <div className="w-full max-w-md bg-surface border border-border rounded-card p-card transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-card">
                <div className="mb-6 text-center">
                    <span className="text-title font-bold text-primary tracking-tight">
                        Link Vault
                    </span>
                </div>

                <Outlet />
            </div>
        </div>
    );
}