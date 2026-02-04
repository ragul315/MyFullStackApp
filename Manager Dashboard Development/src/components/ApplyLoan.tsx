import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Calculator } from 'lucide-react';

export default function ApplyLoan() {
  const { loanType } = useParams<{ loanType: string }>();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    amount: '',
    purpose: '',
    tenure: '',
  });
  
  const [emiData, setEmiData] = useState({
    amount: '',
    tenure: '',
    rate: '10.5',
  });
  
  const [calculatedEMI, setCalculatedEMI] = useState<number | null>(null);

  const getLoanTypeTitle = () => {
    return loanType?.charAt(0).toUpperCase() + (loanType?.slice(1) || '');
  };

  const getRequiredDocuments = () => {
    switch (loanType) {
      case 'personal':
        return ['Salary Slip', 'Income Certificate'];
      case 'vehicle':
        return ['Driving License', 'Dealer Assurity'];
      case 'consumer':
        return ['Product Invoice'];
      case 'education':
        return ['Bonafide Certificate', 'Fees Structure'];
      default:
        return [];
    }
  };

  const calculateEMI = () => {
    const P = parseFloat(emiData.amount);
    const R = parseFloat(emiData.rate) / 12 / 100;
    const N = parseFloat(emiData.tenure);
    
    if (P && R && N) {
      const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
      setCalculatedEMI(Math.round(emi));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Loan application submitted successfully!\nType: ${getLoanTypeTitle()}\nAmount: ₹${formData.amount}\nTenure: ${formData.tenure} months`);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-5xl font-black mb-8">APPLY FOR {getLoanTypeTitle()?.toUpperCase()} LOAN</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Application Form */}
          <div className="lg:col-span-2">
            <div className="border-8 border-black p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="amount" className="text-lg font-black uppercase mb-2 block">
                    Loan Amount (₹)
                  </Label>
                  <Input
                    id="amount"
                    type="number"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="border-4 border-black rounded-none h-14 text-lg font-mono"
                    placeholder="500000"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="tenure" className="text-lg font-black uppercase mb-2 block">
                    Tenure (Months)
                  </Label>
                  <Input
                    id="tenure"
                    type="number"
                    value={formData.tenure}
                    onChange={(e) => setFormData({ ...formData, tenure: e.target.value })}
                    className="border-4 border-black rounded-none h-14 text-lg font-mono"
                    placeholder="24"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="purpose" className="text-lg font-black uppercase mb-2 block">
                    Purpose
                  </Label>
                  <Textarea
                    id="purpose"
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                    className="border-4 border-black rounded-none min-h-24 text-lg font-mono"
                    placeholder="Describe your loan purpose..."
                    required
                  />
                </div>

                <div>
                  <Label className="text-lg font-black uppercase mb-3 block">
                    Required Documents
                  </Label>
                  <div className="space-y-4">
                    {getRequiredDocuments().map((doc) => (
                      <div key={doc}>
                        <Label htmlFor={doc} className="font-mono font-bold mb-2 block">
                          {doc}
                        </Label>
                        <Input
                          id={doc}
                          type="file"
                          className="border-4 border-black rounded-none h-12 font-mono"
                          required
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-14 text-xl font-black uppercase border-4 border-black rounded-none bg-black text-white hover:bg-white hover:text-black"
                >
                  Submit Application
                </Button>
              </form>
            </div>
          </div>

          {/* EMI Calculator */}
          <div className="lg:col-span-1">
            <div className="border-8 border-black p-6 sticky top-4">
              <div className="flex items-center gap-3 mb-6">
                <Calculator className="size-8" strokeWidth={3} />
                <h2 className="text-2xl font-black">EMI CALCULATOR</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="emi-amount" className="font-black uppercase mb-2 block text-sm">
                    Loan Amount (₹)
                  </Label>
                  <Input
                    id="emi-amount"
                    type="number"
                    value={emiData.amount}
                    onChange={(e) => setEmiData({ ...emiData, amount: e.target.value })}
                    className="border-4 border-black rounded-none h-12 font-mono"
                    placeholder="500000"
                  />
                </div>

                <div>
                  <Label htmlFor="emi-tenure" className="font-black uppercase mb-2 block text-sm">
                    Tenure (Months)
                  </Label>
                  <Input
                    id="emi-tenure"
                    type="number"
                    value={emiData.tenure}
                    onChange={(e) => setEmiData({ ...emiData, tenure: e.target.value })}
                    className="border-4 border-black rounded-none h-12 font-mono"
                    placeholder="24"
                  />
                </div>

                <div>
                  <Label htmlFor="emi-rate" className="font-black uppercase mb-2 block text-sm">
                    Interest Rate (%)
                  </Label>
                  <Input
                    id="emi-rate"
                    type="number"
                    step="0.1"
                    value={emiData.rate}
                    onChange={(e) => setEmiData({ ...emiData, rate: e.target.value })}
                    className="border-4 border-black rounded-none h-12 font-mono"
                    placeholder="10.5"
                  />
                </div>

                <Button
                  onClick={calculateEMI}
                  className="w-full h-12 font-black uppercase border-4 border-black rounded-none bg-black text-white hover:bg-white hover:text-black"
                >
                  Calculate
                </Button>

                {calculatedEMI && (
                  <div className="border-4 border-black p-4 bg-yellow-100 mt-4">
                    <p className="font-mono text-sm mb-2">Monthly EMI:</p>
                    <p className="text-3xl font-black">₹{calculatedEMI.toLocaleString()}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
