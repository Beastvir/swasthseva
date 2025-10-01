import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { User, Stethoscope } from "lucide-react";

interface RoleLoginProps {
  onLogin: (role: "asha" | "patient", mobile: string) => void;
}

export function RoleLogin({ onLogin }: RoleLoginProps) {
  const [selectedRole, setSelectedRole] = useState<"asha" | "patient" | null>(null);
  const [mobile, setMobile] = useState("");

  const handleGetOTP = () => {
    if (selectedRole && mobile.length === 10) {
      onLogin(selectedRole, mobile);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Complex Background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, rgba(46, 125, 50, 0.4) 0%, rgba(255, 193, 7, 0.3) 50%, rgba(25, 118, 210, 0.4) 100%)`,
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen px-6 py-8 max-w-md mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Welcome Back</h1>
          <h2 className="text-2xl text-[#F57C00]">स्वागत है</h2>
          <p className="text-muted-foreground mt-2">Select your role to continue</p>
        </div>
        
        {/* Role Selection */}
        <div className="mb-8">
          <p className="mb-4">I am a:</p>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setSelectedRole("asha")}
              className={`
                bg-white rounded-2xl p-6 min-h-[160px] flex flex-col items-center justify-center gap-3
                transition-all duration-200 shadow-md hover:shadow-lg active:scale-95
                ${selectedRole === "asha" 
                  ? 'ring-4 ring-[#F57C00] ring-offset-2' 
                  : 'ring-1 ring-gray-200'
                }
              `}
            >
              <div className={`p-4 rounded-full ${selectedRole === "asha" ? 'bg-[#F57C00]' : 'bg-gray-100'}`}>
                <Stethoscope className={`w-8 h-8 ${selectedRole === "asha" ? 'text-white' : 'text-gray-600'}`} />
              </div>
              <div className="text-center">
                <p className="text-lg">ASHA Worker</p>
                <p className="text-sm text-muted-foreground">आशा कार्यकर्ता</p>
              </div>
            </button>
            
            <button
              onClick={() => setSelectedRole("patient")}
              className={`
                bg-white rounded-2xl p-6 min-h-[160px] flex flex-col items-center justify-center gap-3
                transition-all duration-200 shadow-md hover:shadow-lg active:scale-95
                ${selectedRole === "patient" 
                  ? 'ring-4 ring-[#F57C00] ring-offset-2' 
                  : 'ring-1 ring-gray-200'
                }
              `}
            >
              <div className={`p-4 rounded-full ${selectedRole === "patient" ? 'bg-[#F57C00]' : 'bg-gray-100'}`}>
                <User className={`w-8 h-8 ${selectedRole === "patient" ? 'text-white' : 'text-gray-600'}`} />
              </div>
              <div className="text-center">
                <p className="text-lg">Patient</p>
                <p className="text-sm text-muted-foreground">रोगी</p>
              </div>
            </button>
          </div>
        </div>
        
        {/* Mobile Input */}
        {selectedRole && (
          <div className="flex-1">
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <label className="block mb-3">
                Mobile Number
                <span className="block text-sm text-muted-foreground">मोबाइल ���ंबर</span>
              </label>
              <div className="flex gap-2 mb-4">
                <div className="flex items-center bg-gray-100 px-4 rounded-xl">
                  <span>+91</span>
                </div>
                <Input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  className="flex-1 h-14 bg-gray-100 border-0 rounded-xl text-lg"
                  maxLength={10}
                />
              </div>
              
              <Button
                className="w-full h-14 bg-[#F57C00] hover:bg-[#E65100] text-white rounded-xl text-lg"
                disabled={mobile.length !== 10}
                onClick={handleGetOTP}
              >
                Get OTP / ओटीपी प्राप्त करें
              </Button>
            </div>
          </div>
        )}
        
        {/* Footer */}
        <div className="mt-auto pt-6 text-center text-sm text-muted-foreground">
          By continuing, you agree to our{" "}
          <a href="#" className="text-[#FFB74D] underline">Terms & Privacy Policy</a>
        </div>
      </div>
    </div>
  );
}
