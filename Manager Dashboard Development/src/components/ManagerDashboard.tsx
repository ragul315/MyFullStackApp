import { useState } from 'react';
import { useAuth } from '../App';
import { mockLoanApplications, LoanApplication } from '../App';
import { Button } from './ui/button';
import { LogOut, Eye, CheckCircle, XCircle, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

export default function ManagerDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedApplication, setSelectedApplication] = useState<LoanApplication | null>(null);
  const [showDocuments, setShowDocuments] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [applications, setApplications] = useState<LoanApplication[]>(mockLoanApplications);
  const [filterStatus, setFilterStatus] = useState<'All' | 'Pending' | 'Approved' | 'Rejected' | 'In Progress'>('All');

  const handleLogout = () => {
    logout();
    navigate('/manager-login');
  };

  const handleApprove = (appId: string) => {
    setApplications(prev =>
      prev.map(app =>
        app.id === appId ? { ...app, status: 'Approved' as const } : app
      )
    );
    alert('Loan application approved successfully!');
    setSelectedApplication(null);
  };

  const handleReject = () => {
    if (!selectedApplication || !rejectionReason.trim()) {
      alert('Please provide a rejection reason');
      return;
    }

    setApplications(prev =>
      prev.map(app =>
        app.id === selectedApplication.id
          ? { ...app, status: 'Rejected' as const, rejectionReason }
          : app
      )
    );
    
    alert('Loan application rejected. Customer will be notified.');
    setShowRejectDialog(false);
    setRejectionReason('');
    setSelectedApplication(null);
  };

  const viewDocuments = (app: LoanApplication) => {
    setSelectedApplication(app);
    setShowDocuments(true);
  };

  const openRejectDialog = (app: LoanApplication) => {
    setSelectedApplication(app);
    setShowRejectDialog(true);
  };

  const filteredApplications = applications.filter(app => 
    filterStatus === 'All' || app.status === filterStatus
  );

  const stats = {
    total: applications.length,
    pending: applications.filter(app => app.status === 'Pending').length,
    approved: applications.filter(app => app.status === 'Approved').length,
    rejected: applications.filter(app => app.status === 'Rejected').length,
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Manager Navbar */}
      <nav className="border-b-8 border-black bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-3xl font-black">MANAGER DASHBOARD</h1>
          <div className="flex items-center gap-4">
            <span className="font-mono font-bold">{user?.name}</span>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-4 border-black rounded-none h-10 font-black uppercase hover:bg-black hover:text-white"
            >
              <LogOut className="size-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="border-8 border-black p-6">
            <h3 className="text-lg font-black uppercase mb-2">Total Applications</h3>
            <p className="text-5xl font-black">{stats.total}</p>
          </div>
          <div className="border-8 border-black p-6 bg-yellow-100">
            <h3 className="text-lg font-black uppercase mb-2">Pending</h3>
            <p className="text-5xl font-black">{stats.pending}</p>
          </div>
          <div className="border-8 border-black p-6 bg-green-300">
            <h3 className="text-lg font-black uppercase mb-2">Approved</h3>
            <p className="text-5xl font-black">{stats.approved}</p>
          </div>
          <div className="border-8 border-black p-6 bg-red-300">
            <h3 className="text-lg font-black uppercase mb-2">Rejected</h3>
            <p className="text-5xl font-black">{stats.rejected}</p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-4 mb-6">
          {(['All', 'Pending', 'In Progress', 'Approved', 'Rejected'] as const).map((status) => (
            <Button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`h-12 px-6 font-black uppercase border-4 border-black rounded-none ${
                filterStatus === status
                  ? 'bg-black text-white'
                  : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              {status}
            </Button>
          ))}
        </div>

        {/* Applications Table */}
        <div className="border-8 border-black">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-4 border-black bg-black text-white">
                  <th className="text-left p-4 font-black uppercase">ID</th>
                  <th className="text-left p-4 font-black uppercase">Customer</th>
                  <th className="text-left p-4 font-black uppercase">Email</th>
                  <th className="text-left p-4 font-black uppercase">Loan Type</th>
                  <th className="text-left p-4 font-black uppercase">Amount</th>
                  <th className="text-left p-4 font-black uppercase">Tenure</th>
                  <th className="text-left p-4 font-black uppercase">Applied Date</th>
                  <th className="text-left p-4 font-black uppercase">Status</th>
                  <th className="text-left p-4 font-black uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map((app, index) => (
                  <tr
                    key={app.id}
                    className={index !== filteredApplications.length - 1 ? 'border-b-4 border-black' : ''}
                  >
                    <td className="p-4 font-mono font-bold">{app.id}</td>
                    <td className="p-4 font-mono font-bold">{app.userName}</td>
                    <td className="p-4 font-mono">{app.userEmail}</td>
                    <td className="p-4 font-mono font-bold">{app.loanType}</td>
                    <td className="p-4 font-mono font-bold">₹{app.amount.toLocaleString()}</td>
                    <td className="p-4 font-mono">{app.tenure}M</td>
                    <td className="p-4 font-mono">{new Date(app.appliedDate).toLocaleDateString()}</td>
                    <td className="p-4">
                      <span
                        className={`inline-block px-3 py-1 border-4 border-black font-black text-xs ${
                          app.status === 'Approved'
                            ? 'bg-green-300'
                            : app.status === 'Rejected'
                            ? 'bg-red-300'
                            : app.status === 'In Progress'
                            ? 'bg-yellow-300'
                            : 'bg-gray-200'
                        }`}
                      >
                        {app.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button
                          onClick={() => viewDocuments(app)}
                          className="h-10 px-3 border-4 border-black rounded-none bg-white hover:bg-gray-100"
                          title="View Documents"
                        >
                          <Eye className="size-4" />
                        </Button>
                        {app.status === 'Pending' && (
                          <>
                            <Button
                              onClick={() => handleApprove(app.id)}
                              className="h-10 px-3 border-4 border-black rounded-none bg-green-300 hover:bg-green-400"
                              title="Approve"
                            >
                              <CheckCircle className="size-4" />
                            </Button>
                            <Button
                              onClick={() => openRejectDialog(app)}
                              className="h-10 px-3 border-4 border-black rounded-none bg-red-300 hover:bg-red-400"
                              title="Reject"
                            >
                              <XCircle className="size-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Documents Dialog */}
      <Dialog open={showDocuments} onOpenChange={setShowDocuments}>
        <DialogContent className="max-w-3xl border-8 border-black rounded-none p-0">
          <div className="border-b-4 border-black p-6 bg-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black">APPLICATION DOCUMENTS</DialogTitle>
              <DialogDescription className="font-mono text-lg">
                {selectedApplication?.userName} - {selectedApplication?.id}
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="p-6 space-y-6 max-h-[600px] overflow-y-auto">
            {/* Application Details */}
            <div className="border-4 border-black p-4">
              <h3 className="text-xl font-black mb-4">LOAN DETAILS</h3>
              <div className="grid grid-cols-2 gap-4 font-mono">
                <div>
                  <p className="text-sm font-bold">Loan Type:</p>
                  <p>{selectedApplication?.loanType}</p>
                </div>
                <div>
                  <p className="text-sm font-bold">Amount:</p>
                  <p>₹{selectedApplication?.amount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm font-bold">Purpose:</p>
                  <p>{selectedApplication?.purpose}</p>
                </div>
                <div>
                  <p className="text-sm font-bold">Tenure:</p>
                  <p>{selectedApplication?.tenure} months</p>
                </div>
                <div>
                  <p className="text-sm font-bold">KYC Status:</p>
                  <p className={selectedApplication?.kycVerified ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
                    {selectedApplication?.kycVerified ? 'VERIFIED' : 'NOT VERIFIED'}
                  </p>
                </div>
              </div>
            </div>

            {/* KYC Documents */}
            <div className="border-4 border-black p-4">
              <h3 className="text-xl font-black mb-4">KYC DOCUMENTS</h3>
              <div className="space-y-3">
                {selectedApplication?.documents.panCard && (
                  <div className="flex items-center justify-between p-3 border-4 border-black">
                    <div className="flex items-center gap-3">
                      <FileText className="size-6" strokeWidth={3} />
                      <div>
                        <p className="font-black">PAN Card</p>
                        <p className="font-mono text-sm">{selectedApplication.documents.panCard}</p>
                      </div>
                    </div>
                    <Button className="h-10 border-4 border-black rounded-none bg-white hover:bg-gray-100 font-black">
                      VIEW
                    </Button>
                  </div>
                )}
                {selectedApplication?.documents.aadharCard && (
                  <div className="flex items-center justify-between p-3 border-4 border-black">
                    <div className="flex items-center gap-3">
                      <FileText className="size-6" strokeWidth={3} />
                      <div>
                        <p className="font-black">Aadhar Card</p>
                        <p className="font-mono text-sm">{selectedApplication.documents.aadharCard}</p>
                      </div>
                    </div>
                    <Button className="h-10 border-4 border-black rounded-none bg-white hover:bg-gray-100 font-black">
                      VIEW
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Loan-Specific Documents */}
            <div className="border-4 border-black p-4">
              <h3 className="text-xl font-black mb-4">LOAN DOCUMENTS</h3>
              <div className="space-y-3">
                {Object.entries(selectedApplication?.documents || {}).map(([key, value]) => {
                  if (key !== 'panCard' && key !== 'aadharCard' && value) {
                    return (
                      <div key={key} className="flex items-center justify-between p-3 border-4 border-black">
                        <div className="flex items-center gap-3">
                          <FileText className="size-6" strokeWidth={3} />
                          <div>
                            <p className="font-black">{key.replace(/([A-Z])/g, ' $1').trim().toUpperCase()}</p>
                            <p className="font-mono text-sm">{value}</p>
                          </div>
                        </div>
                        <Button className="h-10 border-4 border-black rounded-none bg-white hover:bg-gray-100 font-black">
                          VIEW
                        </Button>
                      </div>
                    );
                  }
                  return null;
                })}
              </div>
            </div>

            {/* Action Buttons */}
            {selectedApplication?.status === 'Pending' && (
              <div className="flex gap-4">
                <Button
                  onClick={() => {
                    handleApprove(selectedApplication.id);
                    setShowDocuments(false);
                  }}
                  className="flex-1 h-14 text-lg font-black uppercase border-4 border-black rounded-none bg-green-300 hover:bg-green-400"
                >
                  <CheckCircle className="size-5 mr-2" />
                  Approve Loan
                </Button>
                <Button
                  onClick={() => {
                    setShowDocuments(false);
                    openRejectDialog(selectedApplication);
                  }}
                  className="flex-1 h-14 text-lg font-black uppercase border-4 border-black rounded-none bg-red-300 hover:bg-red-400"
                >
                  <XCircle className="size-5 mr-2" />
                  Reject Loan
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Rejection Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent className="border-8 border-black rounded-none p-0">
          <div className="border-b-4 border-black p-6 bg-red-300">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black">REJECT APPLICATION</DialogTitle>
              <DialogDescription className="font-mono text-lg">
                Provide reason for rejection
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="p-6">
            <div className="mb-6">
              <Label className="text-lg font-black uppercase mb-3 block">
                Rejection Reason
              </Label>
              <Textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="border-4 border-black rounded-none min-h-32 text-lg font-mono"
                placeholder="E.g., Incorrect documents submitted. Please upload clear copies of your PAN and Aadhar cards."
              />
            </div>

            <div className="flex gap-4">
              <Button
                onClick={() => {
                  setShowRejectDialog(false);
                  setRejectionReason('');
                }}
                className="flex-1 h-12 font-black uppercase border-4 border-black rounded-none bg-white hover:bg-gray-100"
              >
                Cancel
              </Button>
              <Button
                onClick={handleReject}
                className="flex-1 h-12 font-black uppercase border-4 border-black rounded-none bg-red-300 hover:bg-red-400"
              >
                Confirm Rejection
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
