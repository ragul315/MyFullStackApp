import Navbar from './Navbar';
import { useAuth } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { User, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function Profile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  
  const [profileData, setProfileData] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'user@example.com',
    phone: '+91 9876543210',
    address: '123 Main Street, Mumbai, Maharashtra 400001',
  });

  const kycVerified = true; // Mock verification status
  const cibilScore = 750; // Mock CIBIL score

  const handleSave = () => {
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-5xl font-black mb-8">PROFILE</h1>
        
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Info */}
            <div className="lg:col-span-2">
              <div className="border-8 border-black p-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-black">PERSONAL DETAILS</h2>
                  <Button
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                    className="h-12 px-6 font-black uppercase border-4 border-black rounded-none bg-black text-white hover:bg-white hover:text-black"
                  >
                    {isEditing ? 'Save' : 'Edit'}
                  </Button>
                </div>

                <div className="space-y-6">
                  <div>
                    <Label className="text-lg font-black uppercase mb-2 flex items-center gap-2">
                      <User className="size-5" />
                      Full Name
                    </Label>
                    <Input
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      disabled={!isEditing}
                      className="border-4 border-black rounded-none h-14 text-lg font-mono disabled:opacity-100 disabled:bg-gray-100"
                    />
                  </div>

                  <div>
                    <Label className="text-lg font-black uppercase mb-2 flex items-center gap-2">
                      <Mail className="size-5" />
                      Email Address
                    </Label>
                    <Input
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      disabled={!isEditing}
                      className="border-4 border-black rounded-none h-14 text-lg font-mono disabled:opacity-100 disabled:bg-gray-100"
                    />
                  </div>

                  <div>
                    <Label className="text-lg font-black uppercase mb-2 flex items-center gap-2">
                      <Phone className="size-5" />
                      Phone Number
                    </Label>
                    <Input
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      disabled={!isEditing}
                      className="border-4 border-black rounded-none h-14 text-lg font-mono disabled:opacity-100 disabled:bg-gray-100"
                    />
                  </div>

                  <div>
                    <Label className="text-lg font-black uppercase mb-2 flex items-center gap-2">
                      <MapPin className="size-5" />
                      Address
                    </Label>
                    <Input
                      value={profileData.address}
                      onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                      disabled={!isEditing}
                      className="border-4 border-black rounded-none h-14 text-lg font-mono disabled:opacity-100 disabled:bg-gray-100"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* KYC and CIBIL */}
            <div className="lg:col-span-1 space-y-6">
              {/* KYC Status */}
              <div className="border-8 border-black p-6">
                <h3 className="text-2xl font-black mb-4">KYC STATUS</h3>
                {kycVerified ? (
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="size-8 text-green-600" strokeWidth={3} />
                    <div>
                      <p className="font-black text-lg">VERIFIED</p>
                      <p className="font-mono text-sm">Documents Approved</p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="font-mono mb-4">Complete your KYC verification</p>
                    <Button className="w-full h-12 font-black uppercase border-4 border-black rounded-none bg-black text-white hover:bg-white hover:text-black">
                      Verify Now
                    </Button>
                  </div>
                )}
              </div>

              {/* CIBIL Score - Only show if KYC verified */}
              {kycVerified && (
                <div className="border-8 border-black p-6">
                  <h3 className="text-2xl font-black mb-4">CIBIL SCORE</h3>
                  <div className="text-center">
                    <div className={`inline-block border-8 border-black p-8 mb-4 ${
                      cibilScore >= 750 ? 'bg-green-300' :
                      cibilScore >= 650 ? 'bg-yellow-300' :
                      'bg-red-300'
                    }`}>
                      <p className="text-6xl font-black">{cibilScore}</p>
                    </div>
                    <p className="font-mono text-sm">
                      {cibilScore >= 750 ? 'EXCELLENT' :
                       cibilScore >= 650 ? 'GOOD' :
                       'FAIR'}
                    </p>
                    <p className="font-mono text-xs mt-2">
                      Last updated: 01 Feb 2026
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
