import { useNavigate } from 'react-router-dom';
import { mockLoanApplications } from '../App';
import Navbar from './Navbar';
import { Button } from './ui/button';
import { Wallet, Clock, IndianRupee, FileText } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  
  // Filter applications for current user
  const userApplications = mockLoanApplications.filter(app => app.userEmail === 'user@example.com');
  const approvedLoans = userApplications.filter(app => app.status === 'Approved');
  const totalOutstanding = approvedLoans.reduce((sum, loan) => sum + loan.amount, 0);
  
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-5xl font-black mb-8">DASHBOARD</h1>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="border-8 border-black p-6">
            <div className="flex items-center gap-3 mb-4">
              <Wallet className="size-8" strokeWidth={3} />
              <h3 className="text-xl font-black uppercase">Active Loans</h3>
            </div>
            <p className="text-5xl font-black">{approvedLoans.length}</p>
          </div>
          
          <div className="border-8 border-black p-6">
            <div className="flex items-center gap-3 mb-4">
              <IndianRupee className="size-8" strokeWidth={3} />
              <h3 className="text-xl font-black uppercase">Outstanding</h3>
            </div>
            <p className="text-4xl font-black">₹{totalOutstanding.toLocaleString()}</p>
          </div>
          
          <div className="border-8 border-black p-6">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="size-8" strokeWidth={3} />
              <h3 className="text-xl font-black uppercase">Next EMI</h3>
            </div>
            <p className="text-3xl font-black">15 FEB 2026</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-12">
          <h2 className="text-3xl font-black mb-6">QUICK ACTIONS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              onClick={() => navigate('/loan-products')}
              className="h-20 text-xl font-black uppercase border-4 border-black rounded-none bg-black text-white hover:bg-white hover:text-black"
            >
              Apply New Loan
            </Button>
            <Button
              onClick={() => navigate('/kyc')}
              className="h-20 text-xl font-black uppercase border-4 border-black rounded-none bg-white text-black hover:bg-black hover:text-white"
            >
              Complete KYC
            </Button>
            <Button
              onClick={() => approvedLoans.length > 0 && navigate(`/payment/${approvedLoans[0].id}`)}
              className="h-20 text-xl font-black uppercase border-4 border-black rounded-none bg-white text-black hover:bg-black hover:text-white"
            >
              Pay EMI
            </Button>
          </div>
        </div>

        {/* Applied Loan Status */}
        <div>
          <h2 className="text-3xl font-black mb-6">APPLIED LOAN STATUS</h2>
          <div className="border-8 border-black">
            <table className="w-full">
              <thead>
                <tr className="border-b-4 border-black bg-black text-white">
                  <th className="text-left p-4 font-black uppercase">Loan ID</th>
                  <th className="text-left p-4 font-black uppercase">Type</th>
                  <th className="text-left p-4 font-black uppercase">Amount</th>
                  <th className="text-left p-4 font-black uppercase">Applied Date</th>
                  <th className="text-left p-4 font-black uppercase">Status</th>
                  <th className="text-left p-4 font-black uppercase">Remarks</th>
                </tr>
              </thead>
              <tbody>
                {userApplications.map((app, index) => (
                  <tr key={app.id} className={index !== userApplications.length - 1 ? 'border-b-4 border-black' : ''}>
                    <td className="p-4 font-mono font-bold">{app.id}</td>
                    <td className="p-4 font-mono font-bold">{app.loanType}</td>
                    <td className="p-4 font-mono font-bold">₹{app.amount.toLocaleString()}</td>
                    <td className="p-4 font-mono font-bold">{new Date(app.appliedDate).toLocaleDateString()}</td>
                    <td className="p-4">
                      <span className={`inline-block px-4 py-1 border-4 border-black font-black text-sm ${
                        app.status === 'Approved' ? 'bg-green-300' :
                        app.status === 'Rejected' ? 'bg-red-300' :
                        app.status === 'In Progress' ? 'bg-yellow-300' :
                        'bg-gray-200'
                      }`}>
                        {app.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4 font-mono text-sm">
                      {app.status === 'Rejected' && app.rejectionReason ? (
                        <span className="text-red-600 font-bold">{app.rejectionReason}</span>
                      ) : (
                        '-'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
