import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { CreditCard, Smartphone } from 'lucide-react';

export default function Payment() {
  const { loanId } = useParams<{ loanId: string }>();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');
  
  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  });
  
  const [upiId, setUpiId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Payment processed successfully! EMI has been paid.');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-5xl font-black mb-8">PAY EMI</h1>
        
        <div className="max-w-3xl mx-auto">
          {/* Loan Details */}
          <div className="border-8 border-black p-6 mb-8">
            <h2 className="text-2xl font-black mb-4">PAYMENT DETAILS</h2>
            <div className="grid grid-cols-2 gap-4 font-mono">
              <div>
                <p className="text-sm font-bold">Loan ID:</p>
                <p className="text-lg">{loanId}</p>
              </div>
              <div>
                <p className="text-sm font-bold">EMI Amount:</p>
                <p className="text-2xl font-black">₹25,000</p>
              </div>
              <div>
                <p className="text-sm font-bold">Due Date:</p>
                <p className="text-lg">15 FEB 2026</p>
              </div>
              <div>
                <p className="text-sm font-bold">Outstanding:</p>
                <p className="text-lg">₹8,00,000</p>
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="border-8 border-black p-8">
            <h2 className="text-3xl font-black mb-6">SELECT PAYMENT METHOD</h2>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`border-4 border-black p-4 flex flex-col items-center gap-2 ${
                  paymentMethod === 'card' ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'
                }`}
              >
                <CreditCard className="size-8" strokeWidth={3} />
                <span className="font-black uppercase">Card</span>
              </button>
              
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`border-4 border-black p-4 flex flex-col items-center gap-2 ${
                  paymentMethod === 'upi' ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'
                }`}
              >
                <Smartphone className="size-8" strokeWidth={3} />
                <span className="font-black uppercase">UPI</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {paymentMethod === 'card' ? (
                <>
                  <div>
                    <Label htmlFor="card-number" className="text-lg font-black uppercase mb-2 block">
                      Card Number
                    </Label>
                    <Input
                      id="card-number"
                      type="text"
                      value={cardData.number}
                      onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                      className="border-4 border-black rounded-none h-14 text-lg font-mono"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="card-name" className="text-lg font-black uppercase mb-2 block">
                      Cardholder Name
                    </Label>
                    <Input
                      id="card-name"
                      type="text"
                      value={cardData.name}
                      onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                      className="border-4 border-black rounded-none h-14 text-lg font-mono"
                      placeholder="JOHN DOE"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry" className="text-lg font-black uppercase mb-2 block">
                        Expiry
                      </Label>
                      <Input
                        id="expiry"
                        type="text"
                        value={cardData.expiry}
                        onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                        className="border-4 border-black rounded-none h-14 text-lg font-mono"
                        placeholder="MM/YY"
                        maxLength={5}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="cvv" className="text-lg font-black uppercase mb-2 block">
                        CVV
                      </Label>
                      <Input
                        id="cvv"
                        type="password"
                        value={cardData.cvv}
                        onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                        className="border-4 border-black rounded-none h-14 text-lg font-mono"
                        placeholder="123"
                        maxLength={3}
                        required
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div>
                  <Label htmlFor="upi" className="text-lg font-black uppercase mb-2 block">
                    UPI ID
                  </Label>
                  <Input
                    id="upi"
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="border-4 border-black rounded-none h-14 text-lg font-mono"
                    placeholder="yourname@upi"
                    required
                  />
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-14 text-xl font-black uppercase border-4 border-black rounded-none bg-black text-white hover:bg-white hover:text-black"
              >
                Pay ₹25,000
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
