import React from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Lock, User, CheckCircle2, AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const RegistrationForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm({
    mode: 'onTouched',
  });

  const password = watch('password');

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Form Submitted Success!', data);
    reset();
  };

  return (
    <div className="w-full max-w-md p-8 form-container relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-600"></div>
      
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
          Create Account
        </h2>
        <p className="text-gray-400 text-sm">Join us today! Please fill in your details.</p>
      </div>

      {isSubmitSuccessful && (
        <div className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 flex items-center gap-3 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">Registration successful! Welcome aboard.</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Name Field */}
        <div className="space-y-1 relative">
          <label className="text-sm font-medium text-gray-300 block">Full Name</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className={cn("w-5 h-5 transition-colors", errors.name ? "text-red-400" : "text-gray-500")} />
            </div>
            <input
              type="text"
              placeholder="John Doe"
              className={cn(
                "w-full pl-10 pr-4 py-3 bg-white/5 border rounded-lg outline-none transition-all duration-300",
                "focus:bg-white/10 input-transition placeholder-gray-600 text-white",
                errors.name ? "border-red-500 focus:border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]" : "border-white/10 focus:border-blue-500"
              )}
              {...register('name', {
                required: 'Name is required',
                minLength: { value: 2, message: 'Name must be at least 2 characters long' },
              })}
            />
          </div>
          {errors.name && (
            <p className="text-red-400 text-xs mt-1 flex items-center gap-1 animate-slide-up">
              <AlertCircle className="w-3 h-3" /> {errors.name.message}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div className="space-y-1 relative">
          <label className="text-sm font-medium text-gray-300 block">Email Address</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className={cn("w-5 h-5 transition-colors", errors.email ? "text-red-400" : "text-gray-500")} />
            </div>
            <input
              type="email"
              placeholder="john@example.com"
              className={cn(
                "w-full pl-10 pr-4 py-3 bg-white/5 border rounded-lg outline-none transition-all duration-300",
                "focus:bg-white/10 input-transition placeholder-gray-600 text-white",
                errors.email ? "border-red-500 focus:border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]" : "border-white/10 focus:border-blue-500"
              )}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
            />
          </div>
          {errors.email && (
            <p className="text-red-400 text-xs mt-1 flex items-center gap-1 animate-slide-up">
              <AlertCircle className="w-3 h-3" /> {errors.email.message}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-1 relative">
          <label className="text-sm font-medium text-gray-300 block">Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className={cn("w-5 h-5 transition-colors", errors.password ? "text-red-400" : "text-gray-500")} />
            </div>
            <input
              type="password"
              placeholder="••••••••"
              className={cn(
                "w-full pl-10 pr-4 py-3 bg-white/5 border rounded-lg outline-none transition-all duration-300",
                "focus:bg-white/10 input-transition placeholder-gray-600 text-white",
                errors.password ? "border-red-500 focus:border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]" : "border-white/10 focus:border-blue-500"
              )}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Password must be at least 8 characters' },
                validate: {
                  hasUpperCase: (value) => /[A-Z]/.test(value) || 'Must contain at least one uppercase letter',
                  hasLowerCase: (value) => /[a-z]/.test(value) || 'Must contain at least one lowercase letter',
                  hasNumber: (value) => /[0-9]/.test(value) || 'Must contain at least one number',
                  hasSpecialChar: (value) => /[!@#$%^&*(),.?":{}|<>]/.test(value) || 'Must contain at least one special character',
                },
              })}
            />
          </div>
          {errors.password && (
            <p className="text-red-400 text-xs mt-1 flex items-center gap-1 animate-slide-up">
              <AlertCircle className="w-3 h-3" /> {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div className="space-y-1 relative">
          <label className="text-sm font-medium text-gray-300 block">Confirm Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className={cn("w-5 h-5 transition-colors", errors.confirmPassword ? "text-red-400" : "text-gray-500")} />
            </div>
            <input
              type="password"
              placeholder="••••••••"
              className={cn(
                "w-full pl-10 pr-4 py-3 bg-white/5 border rounded-lg outline-none transition-all duration-300",
                "focus:bg-white/10 input-transition placeholder-gray-600 text-white",
                errors.confirmPassword ? "border-red-500 focus:border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]" : "border-white/10 focus:border-blue-500"
              )}
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (value) => value === password || 'Passwords do not match',
              })}
            />
          </div>
          {errors.confirmPassword && (
            <p className="text-red-400 text-xs mt-1 flex items-center gap-1 animate-slide-up">
              <AlertCircle className="w-3 h-3" /> {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            "w-full py-3 mt-4 rounded-lg font-semibold text-white transition-all duration-300",
            "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500",
            "focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900",
            "transform active:scale-[0.98]",
            isSubmitting ? "opacity-70 cursor-not-allowed" : "hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
          )}
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Creating Account...</span>
            </div>
          ) : (
            'Register'
          )}
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
