import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "./ui/input-otp";

interface OTPVerificationProps {
  mobile: string;
  onVerify: () => void;
}

export function OTPVerification({ mobile, onVerify }: OTPVerificationProps) {
  const [otp, setOtp] = useState("");
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleResend = () => {
    setCountdown(30);
    setCanResend(false);
    setOtp("");
  };

  const handleVerify = () => {
    if (otp.length === 6) {
      onVerify();
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Complex Background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, rgba(46, 125, 50, 0.4) 0%, rgba(25, 118, 210, 0.4) 100%)`,
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen px-6 py-8 max-w-md mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Verify OTP</h1>
          <h2 className="text-2xl text-[#F57C00]">ओटीपी सत्यापित करें</h2>
          <p className="text-muted-foreground mt-4">
            Enter the 6-digit code sent to
          </p>
          <p className="text-lg mt-1">+91 {mobile}</p>
        </div>
        
        {/* OTP Input */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl p-8 shadow-md">
            <div className="flex justify-center mb-8">
              <InputOTP
                maxLength={6}
                value={otp}
                onChange={(value) => setOtp(value)}
              >
                <InputOTPGroup className="gap-3">
                  <InputOTPSlot index={0} className="w-12 h-14 text-xl border-2 rounded-xl" />
                  <InputOTPSlot index={1} className="w-12 h-14 text-xl border-2 rounded-xl" />
                  <InputOTPSlot index={2} className="w-12 h-14 text-xl border-2 rounded-xl" />
                  <InputOTPSlot index={3} className="w-12 h-14 text-xl border-2 rounded-xl" />
                  <InputOTPSlot index={4} className="w-12 h-14 text-xl border-2 rounded-xl" />
                  <InputOTPSlot index={5} className="w-12 h-14 text-xl border-2 rounded-xl" />
                </InputOTPGroup>
              </InputOTP>
            </div>
            
            {/* Timer / Resend */}
            <div className="text-center mb-6">
              {canResend ? (
                <Button
                  variant="ghost"
                  onClick={handleResend}
                  className="text-[#FFB74D]"
                >
                  Resend OTP / फिर से भेजें
                </Button>
              ) : (
                <p className="text-muted-foreground">
                  Resend OTP in <span className="text-[#F57C00]">{countdown}s</span>
                </p>
              )}
            </div>
            
            <Button
              className="w-full h-14 bg-[#F57C00] hover:bg-[#E65100] text-white rounded-xl text-lg"
              disabled={otp.length !== 6}
              onClick={handleVerify}
            >
              Verify & Continue / सत्यापित करें
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
