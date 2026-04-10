import { useState, useEffect } from "react";
import { IoClose } from "react-icons/io5";
import { MdOutlineSecurity } from "react-icons/md";
import { toast } from "react-hot-toast";

const PaymentModal = ({ method, amount, close, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    upiId: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    pin: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateDetails = () => {
    if (method === "UPI") {
      if (!formData.upiId.includes("@")) {
        toast.error("Please enter a valid UPI ID (e.g. user@bank)");
        return false;
      }
    } else {
      if (formData.cardNumber.length < 16) {
        toast.error("Please enter a valid 16-digit card number");
        return false;
      }
      if (!formData.expiry.match(/^\d{2}\/\d{2}$/)) {
        toast.error("Invalid expiry format (MM/YY)");
        return false;
      }
      if (formData.cvv.length < 3) {
        toast.error("Invalid CVV");
        return false;
      }
    }
    return true;
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (validateDetails()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.pin.length < 4) {
      toast.error("Please enter a valid PIN");
      return;
    }

    setLoading(true);
    // Simulate bank authentication delay
    setTimeout(() => {
      onSuccess();
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="p-6 bg-gray-50 flex items-center justify-between border-b">
          <div>
            <h3 className="text-lg font-bold text-gray-800">Complete Payment</h3>
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <MdOutlineSecurity className="text-green-500" /> Secure Encryption
            </p>
          </div>
          <button onClick={close} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <IoClose size={24} className="text-gray-400" />
          </button>
        </div>

        <div className="p-8">
          {/* Amount Badge */}
          <div className="mb-8 text-center bg-red-50 py-3 rounded-2xl border border-red-100">
            <p className="text-xs text-red-400 uppercase tracking-widest font-bold">Payable Amount</p>
            <p className="text-3xl font-black text-red-600">₹{amount.toLocaleString()}</p>
          </div>

          {!loading ? (
            <form onSubmit={step === 1 ? handleNext : handleSubmit} className="space-y-6">
              {step === 1 ? (
                <>
                  {method === "UPI" ? (
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-600 block">UPI ID</label>
                      <input
                        autoFocus
                        type="text"
                        name="upiId"
                        placeholder="username@bank"
                        className="w-full bg-gray-50 border-2 border-gray-100 focus:border-red-500 rounded-xl p-4 transition-all outline-none"
                        value={formData.upiId}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-600 block">Card Number</label>
                        <input
                          autoFocus
                          type="text"
                          name="cardNumber"
                          placeholder="XXXX XXXX XXXX XXXX"
                          maxLength={16}
                          className="w-full bg-gray-50 border-2 border-gray-100 focus:border-red-500 rounded-xl p-4 transition-all outline-none"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-600 block">Expiry (MM/YY)</label>
                          <input
                            type="text"
                            name="expiry"
                            placeholder="MM/YY"
                            maxLength={5}
                            className="w-full bg-gray-50 border-2 border-gray-100 focus:border-red-500 rounded-xl p-4 transition-all outline-none"
                            value={formData.expiry}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-600 block">CVV</label>
                          <input
                            type="password"
                            name="cvv"
                            placeholder="***"
                            maxLength={3}
                            className="w-full bg-gray-50 border-2 border-gray-100 focus:border-red-500 rounded-xl p-4 transition-all outline-none"
                            value={formData.cvv}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  <button
                    type="submit"
                    className="w-full bg-red-600 text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:bg-red-700 transition-all uppercase tracking-widest text-sm"
                  >
                    Next: Enter PIN
                  </button>
                </>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-600 block text-center">
                      Enter {method === "UPI" ? "UPI" : "ATM"} PIN
                    </label>
                    <input
                      autoFocus
                      type="password"
                      name="pin"
                      placeholder="XXXX"
                      maxLength={6}
                      className="w-full bg-gray-50 border-2 border-gray-100 focus:border-red-500 rounded-xl p-4 transition-all outline-none text-center text-2xl tracking-[1em] font-black"
                      value={formData.pin}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="bg-gray-100 text-gray-600 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all uppercase text-xs"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="bg-red-600 text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:bg-red-700 transition-all uppercase text-xs"
                    >
                      Confirm Payment
                    </button>
                  </div>
                </div>
              )}
            </form>
          ) : (
            <div className="py-12 flex flex-col items-center justify-center space-y-6">
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 border-4 border-red-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-gray-800">Authenticating...</p>
                <p className="text-sm text-gray-400">Please do not close or refresh the window</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Notice */}
        <div className="p-4 bg-orange-50 border-t border-orange-100 text-center">
          <p className="text-[10px] text-orange-400 font-bold uppercase tracking-widest">
            Simulation Mode: This is a secure testing environment
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
