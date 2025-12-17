"use client";
import { useState } from "react";
import { Button } from "../button";
import { Form } from "../form";
import { useRouter } from "next/navigation";

const banks = [
  { id: "0111", name: "Opay" },
  { id: "0112", name: "Zenith Bank" },
  { id: "0113", name: "Guarantee Trust Bank" },
  { id: "0114", name: "Heritage Bank" },
];

export default function BankDetails() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    selectedBank: "",
    accountNumber: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClick = () => {
    if (!formData.accountNumber || !formData.selectedBank) {
      window.alert("All fields are required");
      return;
    } else {
      return router.push("/contact-details");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-6 sm:p-8 min-h-3/5">
        <Form>
          <div className="flex flex-col content-between h-2/4 gap-10">
            <div className="flex flex-col space-y-2 gap-2">
              <label
                htmlFor="bank"
                className="text-[16px] mt-10 mb-3 font-medium text-[#013941]"
              >
                Bank
              </label>
              <select
                id="bank"
                name="selectedBank"
                value={formData.selectedBank}
                onChange={handleChange}
                className="w-full h-15 px-3 py-2 sm:px-4 sm:py-3 border-[1] text-[#013941] border-[#E0E0E0] rounded-[30px] flex justify-between"
                required
              >
                <option value="">Select an option</option>
                {banks.map((bank) => (
                  <option key={bank.id} value={bank.id}>
                    {bank.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col space-y-2 gap-2">
              <label
                htmlFor="accountNumber"
                className="text-[16px] font-medium text-[#013941]"
              >
                Account number
              </label>
              <input
                type="text"
                id="accountNumber"
                name="accountNumber"
                value={formData.accountNumber}
                onChange={handleChange}
                placeholder="Enter your account number"
                className="w-full h-15 px-3 py-2 sm:px-4 sm:py-3 border-[1] border-[#E0E0E0] rounded-[30px]"
                required
              />
            </div>

            <div className="flex flex-col space-y-2 gap-2">
              <label
                htmlFor="accountName"
                className="text-[16px] font-medium text-[#013941]"
              >
                Account name
              </label>
              <input
                type="text"
                id="accountName"
                value="ODUTUGA GBEKE"
                disabled
                className="w-full h-15 px-3 py-2 sm:px-4 sm:py-3 border border-gray-200 rounded-[30px] bg-[#F2F2F2] text-[#013941] font-normal"
              />
            </div>
          </div>

          <Button onClick={handleClick} title="Next" />
        </Form>
      </div>
    </div>
  );
}
