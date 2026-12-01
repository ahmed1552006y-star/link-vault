import { useFormik } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function ForgetPassword() {
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            email: '',
        },
        onSubmit: (values) => {
            console.log('Forget Password Form Submitted:', values);
            navigate('/otp');
        },
    });

    return (
        <div>
            <div className="mb-6 text-center">
                <h1 className="text-title font-semibold text-text-main">
                    Forgot Password?
                </h1>
                <p className="text-body text-text-muted mt-1">
                    Enter your email to receive a verification code
                </p>
            </div>

            <form onSubmit={formik.handleSubmit} className="space-y-4">
                <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                />

                <Button type="submit">Send OTP Code</Button>
            </form>

            <p className="mt-6 text-center text-body text-text-muted">
                Remember your password?{' '}
                <Link
                    to="/login"
                    className="relative inline-block text-primary hover:text-primary-hover font-medium transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-primary-hover after:origin-center after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                >
                    Back to Login
                </Link>
            </p>
        </div>
    );
}