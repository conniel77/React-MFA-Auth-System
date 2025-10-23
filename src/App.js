import { useState, useEffect } from 'react';

// Mock authentication service
const authService = {
  users: [
    { id: 1, email: 'admin@example.com', password: 'Admin123!', role: 'admin', name: 'Admin User' },
    { id: 2, email: 'editor@example.com', password: 'Editor123!', role: 'editor', name: 'Editor User' },
    { id: 3, email: 'viewer@example.com', password: 'Viewer123!', role: 'viewer', name: 'Viewer User' }
  ],
  
  login: async (email, password) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const user = authService.users.find(u => u.email === email && u.password === password);
    if (!user) throw new Error('Invalid email or password');
    return { userId: user.id, email: user.email };
  },
  
  register: async (email, password, name) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    if (authService.users.find(u => u.email === email)) {
      throw new Error('Email already exists');
    }
    const newUser = {
      id: authService.users.length + 1,
      email,
      password,
      role: 'viewer',
      name
    };
    authService.users.push(newUser);
    return { userId: newUser.id, email: newUser.email };
  },
  
  generateOTP: async (userId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    return otp;
  },
  
  verifyOTP: async (userId, otp, correctOTP) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    if (otp !== correctOTP) throw new Error('Invalid OTP');
    const user = authService.users.find(u => u.id === userId);
    return { token: 'mock-jwt-token', user };
  }
};

const validators = {
  email: (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return 'Email is required';
    if (!re.test(email)) return 'Invalid email format';
    return '';
  },
  
  password: (password) => {
    if (!password) return 'Password is required';
    if (password.length < 8) return 'Password must be at least 8 characters';
    if (!/[A-Z]/.test(password)) return 'Password must contain an uppercase letter';
    if (!/[a-z]/.test(password)) return 'Password must contain a lowercase letter';
    if (!/[0-9]/.test(password)) return 'Password must contain a number';
    if (!/[!@#$%^&*]/.test(password)) return 'Password must contain a special character (!@#$%^&*)';
    return '';
  },
  
  name: (name) => {
    if (!name) return 'Name is required';
    if (name.length < 2) return 'Name must be at least 2 characters';
    return '';
  },
  
  otp: (otp) => {
    if (!otp) return 'OTP is required';
    if (!/^\d{6}$/.test(otp)) return 'OTP must be 6 digits';
    return '';
  }
};

const LoginPage = ({ onLoginSuccess, onNavigateToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    
    const emailError = validators.email(email);
    const passwordError = validators.password(password);
    
    if (emailError || passwordError) {
      setErrors({ email: emailError, password: passwordError });
      return;
    }
    
    setErrors({});
    setLoading(true);
    
    try {
      const result = await authService.login(email, password);
      onLoginSuccess(result);
    } catch (error) {
      setServerError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-slate-800 w-full max-w-md p-8 border border-slate-700">
        <h1 className="text-2xl font-semibold text-slate-100 mb-6">Login</h1>
        
        {serverError && (
          <div className="mb-4 p-3 bg-red-900/20 border border-red-800 text-red-200 text-sm" data-testid="login-error">
            {serverError}
          </div>
        )}
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-1.5">Email</label>
            <input
              type="email"
              data-testid="email-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-3 py-2 bg-slate-900 border ${errors.email ? 'border-red-600' : 'border-slate-700'} text-slate-100 focus:outline-none focus:border-blue-500`}
              placeholder="you@example.com"
            />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
          </div>
          
          <div>
            <label className="block text-sm text-slate-300 mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                data-testid="password-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-3 py-2 bg-slate-900 border ${errors.password ? 'border-red-600' : 'border-slate-700'} text-slate-100 focus:outline-none focus:border-blue-500`}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-300 text-xs"
              >
                {showPassword ? 'hide' : 'show'}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}
          </div>
          
          <button
            onClick={handleSubmit}
            data-testid="login-button"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2.5 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>
        
        <div className="mt-4 text-center">
          <button
            onClick={onNavigateToSignup}
            className="text-blue-400 hover:text-blue-300 text-sm"
            data-testid="signup-link"
          >
            Need an account?
          </button>
        </div>
    
      </div>
    </div>
  );
};

const SignupPage = ({ onSignupSuccess, onNavigateToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    
    const nameError = validators.name(name);
    const emailError = validators.email(email);
    const passwordError = validators.password(password);
    
    if (nameError || emailError || passwordError) {
      setErrors({ name: nameError, email: emailError, password: passwordError });
      return;
    }
    
    setErrors({});
    setLoading(true);
    
    try {
      const result = await authService.register(email, password, name);
      onSignupSuccess(result);
    } catch (error) {
      setServerError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-slate-800 w-full max-w-md p-8 border border-slate-700">
        <h1 className="text-2xl font-semibold text-slate-100 mb-6">Sign Up</h1>
        
        {serverError && (
          <div className="mb-4 p-3 bg-red-900/20 border border-red-800 text-red-200 text-sm" data-testid="signup-error">
            {serverError}
          </div>
        )}
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-1.5">Name</label>
            <input
              type="text"
              data-testid="name-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full px-3 py-2 bg-slate-900 border ${errors.name ? 'border-red-600' : 'border-slate-700'} text-slate-100 focus:outline-none focus:border-blue-500`}
              placeholder="John Doe"
            />
            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
          </div>
          
          <div>
            <label className="block text-sm text-slate-300 mb-1.5">Email</label>
            <input
              type="email"
              data-testid="signup-email-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-3 py-2 bg-slate-900 border ${errors.email ? 'border-red-600' : 'border-slate-700'} text-slate-100 focus:outline-none focus:border-blue-500`}
              placeholder="you@example.com"
            />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
          </div>
          
          <div>
            <label className="block text-sm text-slate-300 mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                data-testid="signup-password-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-3 py-2 bg-slate-900 border ${errors.password ? 'border-red-600' : 'border-slate-700'} text-slate-100 focus:outline-none focus:border-blue-500`}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-300 text-xs"
              >
                {showPassword ? 'hide' : 'show'}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}
          </div>
          
          <button
            type="submit"
            data-testid="signup-button"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2.5 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </div>
        
        <div className="mt-4 text-center">
          <button
            onClick={onNavigateToLogin}
            className="text-blue-400 hover:text-blue-300 text-sm"
            data-testid="login-link"
          >
            Already have an account?
          </button>
        </div>
      </div>
    </div>
  );
};

const MFAPage = ({ userId, email, onMFASuccess, onBack }) => {
  const [otp, setOtp] = useState('');
  const [correctOTP, setCorrectOTP] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  useEffect(() => {
    generateAndSendOTP();
  }, []);

  const generateAndSendOTP = async () => {
    setResendLoading(true);
    try {
      const otp = await authService.generateOTP(userId);
      setCorrectOTP(otp);
      setOtpSent(true);
      setError('');
    } catch (error) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setResendLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    const otpError = validators.otp(otp);
    if (otpError) {
      setError(otpError);
      return;
    }
    
    setLoading(true);
    
    try {
      const result = await authService.verifyOTP(userId, otp, correctOTP);
      onMFASuccess(result);
    } catch (error) {
      setError(error.message);
      setOtp('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-slate-800 w-full max-w-md p-8 border border-slate-700">
        <h1 className="text-2xl font-semibold text-slate-100 mb-2">Two-Factor Auth</h1>
        <p className="text-slate-400 text-sm mb-6">
          Code sent to {email}
        </p>
        
        {otpSent && (
          <div className="mb-4 p-3 bg-green-900/20 border border-green-800 text-green-200 text-sm">
            <strong>Your code: {correctOTP}</strong> (demo only)
          </div>
        )}
        
        {error && (
          <div className="mb-4 p-3 bg-red-900/20 border border-red-800 text-red-200 text-sm" data-testid="mfa-error">
            {error}
          </div>
        )}
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-1.5">6-digit code</label>
            <input
              type="text"
              data-testid="otp-input"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-700 text-slate-100 focus:outline-none focus:border-blue-500 text-center text-xl tracking-wider"
              placeholder="000000"
              maxLength={6}
            />
          </div>
          
          <button
            type="submit"
            onClick={handleSubmit}
            data-testid="verify-button"
            disabled={loading || otp.length !== 6}
            className="w-full bg-blue-600 text-white py-2.5 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Verifying...' : 'Verify'}
          </button>
        </div>
        
        <div className="mt-4 flex justify-between items-center text-sm">
          <button
            onClick={onBack}
            className="text-slate-400 hover:text-slate-300"
            data-testid="back-button"
          >
            ← Back
          </button>
          
          <button
            onClick={generateAndSendOTP}
            disabled={resendLoading}
            className="text-blue-400 hover:text-blue-300 disabled:text-blue-600"
            data-testid="resend-button"
          >
            {resendLoading ? 'Sending...' : 'Resend'}
          </button>
        </div>
      </div>
    </div>
  );
};

const Dashboard = ({ user, onLogout }) => {
  const [documents, setDocuments] = useState([
    { id: 1, title: 'Project Proposal', status: 'Draft' },
    { id: 2, title: 'Q4 Report', status: 'Published' },
    { id: 3, title: 'Meeting Notes', status: 'Draft' }
  ]);
  
  const canEdit = user.role === 'admin' || user.role === 'editor';
  
  const handleEdit = (docId) => {
    const newStatus = documents.find(d => d.id === docId).status === 'Draft' ? 'Published' : 'Draft';
    setDocuments(docs => docs.map(d => d.id === docId ? { ...d, status: newStatus } : d));
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <nav className="bg-slate-800 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-lg font-semibold text-slate-100">Dashboard</h1>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-slate-300" data-testid="user-name">{user.name}</p>
                <span className="text-xs text-slate-500" data-testid="user-role">{user.role}</span>
              </div>
              <button
                onClick={onLogout}
                data-testid="logout-button"
                className="px-3 py-1.5 text-sm text-red-400 hover:text-red-300 border border-red-800 hover:border-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-xl text-slate-100 mb-1">Hey {user.name}</h2>
          <p className="text-sm text-slate-400">
            {canEdit ? 'You can edit documents' : 'View-only access'}
          </p>
        </div>
        
        <div className="bg-slate-800 border border-slate-700">
          <div className="px-4 py-3 border-b border-slate-700">
            <h3 className="text-sm font-medium text-slate-200">Documents</h3>
          </div>
          
          <div>
            {documents.map((doc) => (
              <div key={doc.id} className="px-4 py-3 border-b border-slate-700 last:border-0 flex items-center justify-between hover:bg-slate-750">
                <div>
                  <p className="text-slate-200 text-sm">{doc.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{doc.status}</p>
                </div>
                
                {canEdit ? (
                  <button
                    onClick={() => handleEdit(doc.id)}
                    data-testid={`edit-button-${doc.id}`}
                    className="px-3 py-1.5 bg-blue-600 text-white text-sm hover:bg-blue-700 transition-colors"
                  >
                    Toggle
                  </button>
                ) : (
                  <span className="text-xs text-slate-500" data-testid={`view-only-${doc.id}`}>Read only</span>
                )}
              </div>
            ))}
          </div>
        </div>
        
        {!canEdit && (
          <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-800">
            <p className="text-sm text-yellow-200">
              Contact admin for edit access
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [loginData, setLoginData] = useState(null);
  const [authData, setAuthData] = useState(null);

  const handleLoginSuccess = (data) => {
    setLoginData(data);
    setCurrentPage('mfa');
  };

  const handleSignupSuccess = (data) => {
    setLoginData(data);
    setCurrentPage('mfa');
  };

  const handleMFASuccess = (data) => {
    setAuthData(data);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setLoginData(null);
    setAuthData(null);
    setCurrentPage('login');
  };

  const handleBackToLogin = () => {
    setLoginData(null);
    setCurrentPage('login');
  };

  return (
    <>
      {currentPage === 'login' && (
        <LoginPage 
          onLoginSuccess={handleLoginSuccess}
          onNavigateToSignup={() => setCurrentPage('signup')}
        />
      )}
      
      {currentPage === 'signup' && (
        <SignupPage 
          onSignupSuccess={handleSignupSuccess}
          onNavigateToLogin={() => setCurrentPage('login')}
        />
      )}
      
      {currentPage === 'mfa' && loginData && (
        <MFAPage 
          userId={loginData.userId}
          email={loginData.email}
          onMFASuccess={handleMFASuccess}
          onBack={handleBackToLogin}
        />
      )}
      
      {currentPage === 'dashboard' && authData && (
        <Dashboard 
          user={authData.user}
          onLogout={handleLogout}
        />
      )}
    </>
  );
}