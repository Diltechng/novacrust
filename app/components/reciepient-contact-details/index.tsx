"use client";
import { useRouter } from "next/navigation";
import { Button } from "../button";
import { Form } from "../form";
import { useState } from "react";

const codes = [
  { id: "+777", name: "+777" },
  { id: "+242", name: "+242" },
  { id: "+255", name: "+255" },
];
export const ContactDetails = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    selectedCode: "",
    email: "",
    phoneNumber: "",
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
    if (!formData.email || (!formData.phoneNumber && !formData.selectedCode)) {
      window.alert("All fields are required");
      return;
    } else {
      window.alert("Success");
      return router.push("/");
    }
  };
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-6 sm:p-8 min-h-3/5">
        <Form>
          <div className="flex flex-col content-between h-2/4">
            <div className="flex flex-col space-y-2 gap-2">
              <label
                htmlFor="email"
                className="text-[16px] font-medium text-[#013941] "
              >
                Recipient email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter recipient email"
                className="w-full h-15 px-3 py-2 sm:px-4 sm:py-3 border-[1] border-[#E0E0E0] rounded-[30px]"
              />
            </div>

            <div className="flex flex-col space-y-2 gap-2">
              <label
                htmlFor="code"
                className="text-[16px] mt-10 mb-3 font-medium text-[#013941]"
              >
                Recipient phone number
              </label>
              <div className="flex">
                <select
                  id="code"
                  name="selectedCode"
                  value={formData.selectedCode}
                  onChange={handleChange}
                  className="max-w-34 h-15 px-3 py-2 sm:px-4 sm:py-3 border-[1] text-[#013941] border-[#E0E0E0] rounded-bl-[30px] rounded-tl-[30px] flex justify-between"
                >
                  <option value="+234">+234</option>
                  {codes.map((code) => (
                    <option key={code.id} value={code.id}>
                      {code.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  id="phone-number"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="0000 0000 0000 0000"
                  className="w-full h-15 px-3 py-2 sm:px-4 sm:py-3 border-[1] border-[#E0E0E0] rounded-br-[30px] rounded-tr-[30px]"
                />
              </div>
            </div>
          </div>

          <Button onClick={handleClick} title="Next" />
        </Form>
      </div>
    </div>
  );
};
