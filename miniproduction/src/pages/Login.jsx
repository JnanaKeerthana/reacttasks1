import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { login } = useAuth();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const onSubmit = async (data) => {
        setIsSubmitting(true);
        setErrorMsg('');
        try {
            await login(data.username, data.password);
            navigate('/');
        } catch (error) {
            setErrorMsg(error.message || 'Invalid username or password');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <div className="login-logo">
                        <div className="logo-icon">C</div>
                    </div>
                    <h1>Welcome Back</h1>
                    <p>Enter your credentials to access the dashboard</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="login-form">
                    <div className="form-group">
                        <label className="form-label" htmlFor="username">Username</label>
                        <input
                            id="username"
                            type="text"
                            className="form-control"
                            placeholder="admin"
                            {...register('username', { required: 'Username is required' })}
                        />
                        {errors.username && <span className="form-error">{errors.username.message}</span>}
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            className="form-control"
                            placeholder="••••••••"
                            {...register('password', { required: 'Password is required' })}
                        />
                        {errors.password && <span className="form-error">{errors.password.message}</span>}
                    </div>

                    {errorMsg && <div className="login-error">{errorMsg}</div>}

                    <button type="submit" className="btn-primary login-btn" disabled={isSubmitting}>
                        {isSubmitting ? (
                            <span className="btn-spinner"></span>
                        ) : (
                            <>
                                <LogIn size={20} />
                                <span>Sign In</span>
                            </>
                        )}
                    </button>
                </form>

                <div className="login-footer">
                    <p>Demo Credentials: <b>Any username/password</b> will work.</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
