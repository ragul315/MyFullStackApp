import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { CreditCard, FileText } from 'lucide-react';

export default function KYC() {
  const navigate = useNavigate();
  const [panCard, setPanCard] = useState<File | null>(null);
  const [aadharCard, setAadharCard] = useState<File | null>(null);
  const [panNumber, setPanNumber] = useState('');
  const [aadharNumber, setAadharNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('KYC verification submitted successfully! You will be notified once verified.');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-5xl font-black mb-8">KYC VERIFICATION</h1>
        
        <div className="max-w-3xl mx-auto border-8 border-black p-8">
          <div className="border-4 border-black bg-yellow-100 p-4 mb-8">
            <p className="font-mono font-bold">
              ⚠ Complete your KYC verification to apply for loans. Upload clear images of your documents.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* PAN Card Section */}
            <div className="border-4 border-black p-6">
              <div className="flex items-center gap-3 mb-6">
                <CreditCard className="size-8" strokeWidth={3} />
                <h2 className="text-2xl font-black">PAN CARD</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="pan-number" className="text-lg font-black uppercase mb-2 block">
                    PAN Number
                  </Label>
                  <Input
                    id="pan-number"
                    type="text"
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                    className="border-4 border-black rounded-none h-14 text-lg font-mono uppercase"
                    placeholder="ABCDE1234F"
                    maxLength={10}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="pan-upload" className="text-lg font-black uppercase mb-2 block">
                    Upload PAN Card
                  </Label>
                  <Input
                    id="pan-upload"
                    type="file"
                    onChange={(e) => setPanCard(e.target.files?.[0] || null)}
                    className="border-4 border-black rounded-none h-14 font-mono"
                    accept="image/*,.pdf"
                    required
                  />
                  {panCard && (
                    <p className="mt-2 font-mono text-sm">Selected: {panCard.name}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Aadhar Card Section */}
            <div className="border-4 border-black p-6">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="size-8" strokeWidth={3} />
                <h2 className="text-2xl font-black">AADHAR CARD</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="aadhar-number" className="text-lg font-black uppercase mb-2 block">
                    Aadhar Number
                  </Label>
                  <Input
                    id="aadhar-number"
                    type="text"
                    value={aadharNumber}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      if (value.length <= 12) {
                        setAadharNumber(value);
                      }
                    }}
                    className="border-4 border-black rounded-none h-14 text-lg font-mono"
                    placeholder="1234 5678 9012"
                    maxLength={12}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="aadhar-upload" className="text-lg font-black uppercase mb-2 block">
                    Upload Aadhar Card
                  </Label>
                  <Input
                    id="aadhar-upload"
                    type="file"
                    onChange={(e) => setAadharCard(e.target.files?.[0] || null)}
                    className="border-4 border-black rounded-none h-14 font-mono"
                    accept="image/*,.pdf"
                    required
                  />
                  {aadharCard && (
                    <p className="mt-2 font-mono text-sm">Selected: {aadharCard.name}</p>
                  )}
                </div>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-14 text-xl font-black uppercase border-4 border-black rounded-none bg-black text-white hover:bg-white hover:text-black"
            >
              Submit KYC
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
