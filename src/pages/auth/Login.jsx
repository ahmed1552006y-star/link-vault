import { useFormik } from 'formik';
import { Link } from 'react-router-dom';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const linkUnderlineClasses =
    "relative inline-block text-primary hover:text-primary-hover font-medium transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-primary-hover after:origin-center after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100";

export default function Login() {
    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
        },
        onSubmit: (values) => {
            console.log('Login Form Submitted:', values);
        },
    });

    return (
        <div>
            <div className="mb-6 text-center">
                <h1 className="text-title font-semibold text-text-main">
                    Welcome Back
                </h1>
                <p className="text-body text-text-muted mt-1">
                    Sign in to access your saved links
                </p>
            </div>

            <form onSubmit={formik.handleSubmit} className="space-y-4">
                <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="Ahmed@gmail.com"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                />

                <Input
                    label="Password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                />

                <div className="flex justify-end">
                    <Link to="/forget-password" className={linkUnderlineClasses}>
                        Forgot password?
                    </Link>
                </div>

                <Button type="submit">Sign In</Button>
            </form>

            <p className="mt-6 text-center text-body text-text-muted">
                Don't have an account?{' '}
                <Link to="/register" className={linkUnderlineClasses}>
                    Create account
                </Link>
            </p>
        </div>
    );
}