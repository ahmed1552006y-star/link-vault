import { useFormik } from 'formik';
import { Link } from 'react-router-dom';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function Register() {
    const formik = useFormik({
        initialValues: {
            fullName: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
        onSubmit: (values) => {
            console.log('Register Form Submitted:', values);
        },
    });

    return (
        <div>
            <div className="mb-6 text-center">
                <h1 className="text-title font-semibold text-text-main">
                    Create an Account
                </h1>
                <p className="text-body text-text-muted mt-1">
                    Start organizing your links in one place
                </p>
            </div>

            <form onSubmit={formik.handleSubmit} className="space-y-4">
                <Input
                    label="Full Name"
                    name="fullName"
                    type="text"
                    placeholder="Omer Talaat"
                    value={formik.values.fullName}
                    onChange={formik.handleChange}
                />

                <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="Ahmed@example.com"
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

                <Input
                    label="Confirm Password"
                    name="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formik.values.confirmPassword}
                    onChange={formik.handleChange}
                />

                <Button type="submit">Register</Button>
            </form>

            <p className="mt-6 text-center text-body text-text-muted">
                Already have an account?{' '}
                <Link
                    to="/login"
                    className="relative inline-block text-primary hover:text-primary-hover font-medium transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-primary-hover after:origin-center after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                >
                    Sign in
                </Link>
            </p>
        </div>
    );
}