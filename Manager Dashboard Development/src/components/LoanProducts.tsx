import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { Button } from './ui/button';
import { Wallet, Car, ShoppingCart, GraduationCap } from 'lucide-react';

const loanTypes = [
  {
    type: 'Personal',
    icon: Wallet,
    description: 'Quick loans for personal needs',
    features: ['Up to ₹20 Lakhs', '12-60 Months', 'Minimal Documentation'],
  },
  {
    type: 'Vehicle',
    icon: Car,
    description: 'Finance your dream vehicle',
    features: ['Up to ₹50 Lakhs', '12-84 Months', 'Low Interest Rates'],
  },
  {
    type: 'Consumer',
    icon: ShoppingCart,
    description: 'Easy purchase financing',
    features: ['Up to ₹10 Lakhs', '6-36 Months', 'Instant Approval'],
  },
  {
    type: 'Education',
    icon: GraduationCap,
    description: 'Invest in your education',
    features: ['Up to ₹50 Lakhs', '60-180 Months', 'Flexible Repayment'],
  },
];

export default function LoanProducts() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-5xl font-black mb-4">LOAN PRODUCTS</h1>
        <p className="text-xl font-mono mb-12">Choose the loan type that fits your needs</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {loanTypes.map((loan) => {
            const Icon = loan.icon;
            return (
              <div key={loan.type} className="border-8 border-black p-8">
                <Icon className="size-16 mb-4" strokeWidth={3} />
                <h2 className="text-3xl font-black mb-3">{loan.type.toUpperCase()} LOAN</h2>
                <p className="text-lg font-mono mb-6">{loan.description}</p>
                
                <ul className="space-y-2 mb-8">
                  {loan.features.map((feature, index) => (
                    <li key={index} className="font-mono flex items-center gap-2">
                      <span className="inline-block size-3 bg-black"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button
                  onClick={() => navigate(`/apply-loan/${loan.type.toLowerCase()}`)}
                  className="w-full h-14 text-xl font-black uppercase border-4 border-black rounded-none bg-black text-white hover:bg-white hover:text-black"
                >
                  Apply Now
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
