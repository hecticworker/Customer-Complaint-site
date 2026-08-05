import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { verifyOTP, forgotPassword } from "../../services/api/PassService";
import { register } from "../../services/api/AuthService";
import Button from "../../components/Button";

export default function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();

  const email =
    location.state?.email || localStorage.getItem("email");

  const isRegisterOtp =
    location.state?.isRegisterOtp || false;

  const [otp, setOtp] = useState(Array(4).fill(""));
  const [msg, setMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();

    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 4);

    if (pasted.length !== 4) return;

    const newOtp = pasted.split("");
    setOtp(newOtp);

    document.getElementById("otp-3")?.focus();
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    const otpCode = otp.join("");

    if (otpCode.length !== 4) {
      setSuccess(false);
      setMsg("Please enter a valid 4-digit OTP.");
      return;
    }

    try {
      await verifyOTP({
        email,
        otp: otpCode,
      });

      setSuccess(true);
      setMsg("OTP verified successfully!");

      if (isRegisterOtp) {
        navigate("/login");
      } else {
        navigate("/reset-pass", {
          state: {
            email,
            otpCode: otpCode,
          },
        });
      }
    } catch (err) {
      setSuccess(false);

      setMsg(
        err.response?.data?.message ||
        err.response?.data?.messages?.[0] ||
        "Invalid OTP."
      );
    }
  };

  const resendOtp = async () => {
    try {
      if (isRegisterOtp) {
        await register({
          email,
          isRegisterOtp: true,
          isLoginOtp: false,
        });
      } else {
        await forgotPassword({
          email,
        });
      }

      setOtp(Array(4).fill(""));
      setSuccess(true);
      setMsg("OTP resent successfully!");

      document.getElementById("otp-0")?.focus();
    } catch (err) {
      setSuccess(false);

      setMsg(
        err.response?.data?.message ||
        "Unable to resend OTP."
      );
    }
  };

  return (
    <div>
      <div className="w-full max-w-md rounded-xl bg-[#0f1021] p-9 shadow-[0_0_20px_rgba(0,191,255,.35)]">

        <h2 className="mb-6 text-3xl font-bold text-white">
          OTP Verification
        </h2>

        {msg && (
          <div className="mb-5 flex justify-center">
            <p
              className={`rounded-lg px-4 py-2 text-sm font-mono ${success
                  ? "bg-green-500/10 text-green-400"
                  : "bg-red-500/10 text-red-400"
                }`}
            >
              {msg}
            </p>
          </div>
        )}

        <form onSubmit={onSubmit}>
          <div className="mb-6 flex justify-around">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={1}
                autoFocus={index === 0}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="h-12 w-10 rounded-md border border-gray-500 bg-transparent text-center text-xl text-white outline-none transition focus:border-cyan-400"
              />
            ))}
          </div>

          <Button
            type="submit"
            disabled={otp.join("").length !== 4}
          >
            Verify OTP →
          </Button>
        </form>

        <div className="mt-6 flex justify-between text-sm">
          <Link
            to="/login"
            className="text-cyan-400 hover:underline"
          >
            ← Back to Login
          </Link>

          <button
            type="button"
            onClick={resendOtp}
            className="text-cyan-400 hover:underline"
          >
            Resend OTP
          </button>
        </div>

      </div>
    </div>
  );
}