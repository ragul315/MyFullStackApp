import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, createContext, useContext } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import LoanProducts from './components/LoanProducts';
import ApplyLoan from './components/ApplyLoan';
import KYC from './components/KYC';
import Profile from './components/Profile';
import Payment from './components/Payment';
import ManagerLogin from './components/ManagerLogin';
import ManagerDashboard from './components/ManagerDashboard';

// Auth Context
interface AuthContextType {
  user: { email: string; name: string; role: 'customer' | 'manager' } | null;
  login: (email: string, password: string, role: 'customer' | 'manager') => boolean;
  signup: (email: string, password: string, name: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

// Mock loan applications data
export interface LoanApplication {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  loanType: 'Personal' | 'Vehicle' | 'Consumer' | 'Education';
  amount: number;
  purpose: string;
  tenure: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'In Progress';
  rejectionReason?: string;
  appliedDate: string;
  documents: {
    panCard?: string;
    aadharCard?: string;
    salarySlip?: string;
    incomeCertificate?: string;
    drivingLicense?: string;
    dealerAssurity?: string;
    productInvoice?: string;
    bonafideCertificate?: string;
    feesStructure?: string;
  };
  kycVerified: boolean;
}

// Global state for loan applications
export const mockLoanApplications: LoanApplication[] = [
  {
    id: 'LA001',
    userId: 'user@example.com',
    userName: 'John Doe',
    userEmail: 'user@example.com',
    loanType: 'Personal',
    amount: 500000,
    purpose: 'Home Renovation',
    tenure: 24,
    status: 'Pending',
    appliedDate: '2026-01-15',
    documents: {
      panCard: 'pan_john.pdf',
      aadharCard: 'aadhar_john.pdf',
      salarySlip: 'salary_slip.pdf',
      incomeCertificate: 'income_cert.pdf',
    },
    kycVerified: true,
  },
  {
    id: 'LA002',
    userId: 'user@example.com',
    userName: 'John Doe',
    userEmail: 'user@example.com',
    loanType: 'Vehicle',
    amount: 800000,
    purpose: 'Car Purchase',
    tenure: 60,
    status: 'Approved',
    appliedDate: '2026-01-10',
    documents: {
      panCard: 'pan_john.pdf',
      aadharCard: 'aadhar_john.pdf',
      drivingLicense: 'dl_john.pdf',
      dealerAssurity: 'dealer_letter.pdf',
    },
    kycVerified: true,
  },
  {
    id: 'LA003',
    userId: 'jane@example.com',
    userName: 'Jane Smith',
    userEmail: 'jane@example.com',
    loanType: 'Education',
    amount: 1200000,
    purpose: 'Masters Degree',
    tenure: 84,
    status: 'In Progress',
    appliedDate: '2026-01-20',
    documents: {
      panCard: 'pan_jane.pdf',
      aadharCard: 'aadhar_jane.pdf',
      bonafideCertificate: 'bonafide.pdf',
      feesStructure: 'fees.pdf',
    },
    kycVerified: true,
  },
];

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ email: string; name: string; role: 'customer' | 'manager' } | null>(null);

  const login = (email: string, password: string, role: 'customer' | 'manager') => {
    // Mock login
    if (role === 'manager' && email === 'manager@loanapp.com' && password === 'manager123') {
      setUser({ email, name: 'Loan Manager', role: 'manager' });
      return true;
    }
    if (role === 'customer' && password.length >= 6) {
      setUser({ email, name: 'John Doe', role: 'customer' });
      return true;
    }
    return false;
  };

  const signup = (email: string, password: string, name: string) => {
    if (email && password.length >= 6 && name) {
      setUser({ email, name, role: 'customer' });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function ProtectedRoute({ children, requireRole }: { children: React.ReactNode; requireRole?: 'customer' | 'manager' }) {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (requireRole && user.role !== requireRole) {
    return <Navigate to={user.role === 'manager' ? '/manager' : '/dashboard'} replace />;
  }
  
  return <>{children}</>;
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/manager-login" element={<ManagerLogin />} />
          
          <Route path="/dashboard" element={
            <ProtectedRoute requireRole="customer">
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/loan-products" element={
            <ProtectedRoute requireRole="customer">
              <LoanProducts />
            </ProtectedRoute>
          } />
          <Route path="/apply-loan/:loanType" element={
            <ProtectedRoute requireRole="customer">
              <ApplyLoan />
            </ProtectedRoute>
          } />
          <Route path="/kyc" element={
            <ProtectedRoute requireRole="customer">
              <KYC />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute requireRole="customer">
              <Profile />
            </ProtectedRoute>
          } />
          <Route path="/payment/:loanId" element={
            <ProtectedRoute requireRole="customer">
              <Payment />
            </ProtectedRoute>
          } />
          
          <Route path="/manager" element={
            <ProtectedRoute requireRole="manager">
              <ManagerDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}
