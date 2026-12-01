import { useFormik } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function OtpVerification() {
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            otp: '',
        },
        onSubmit: (values) => {
            console.log('OTP Verification Submitted:', values);
            navigate('/reset-password');
        },
    });

    return (
        <div>
            <div className="mb-6 text-center">
                <h1 className="text-title font-semibold text-text-main">
                    Verify Your Email
                </h1>
                <p className="text-body text-text-muted mt-1">
                    Enter the 6-digit code sent to your email
                </p>
            </div>

            <form onSubmit={formik.handleSubmit} className="space-y-4">
                <Input
                    label="Verification Code (OTP)"
                    name="otp"
                    type="text"
                    placeholder="123456"
                    value={formik.values.otp}
                    onChange={formik.handleChange}
                />

                <Button type="submit">Verify Code</Button>
            </form>

            <p className="mt-6 text-center text-body text-text-muted">
                Didn't receive a code?{' '}
                <Link
                    to="/forget-password"
                    className="relative inline-block text-primary hover:text-primary-hover font-medium transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-primary-hover after:origin-center after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                >
                    Resend
                </Link>
            </p>
        </div>
    );
}