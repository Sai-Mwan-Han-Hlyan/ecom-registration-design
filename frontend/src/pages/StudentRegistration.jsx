import React from "react";
import FormWrapper from "../components/FormWrapper";
import InputField from "../components/InputField";
import SubmitButton from "../components/Submitbutton";

export default function StudentRegistration() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Student Registration
        </h2>
        <FormWrapper>
          <InputField label="First Name" />
          <InputField label="Last Name" />
          <InputField label="Email" type="email" />
          <InputField label="Phone" />
          <InputField label="Password" type="password" />
          <InputField label="Institution Name" />
          <InputField label="Student ID" />
          <InputField label="Card Expiry Date" type="date" />
          <InputField label="Student Card Image URL" />
          <InputField label="Date of Birth" type="date" />
          <SubmitButton color="green">Register</SubmitButton>
        </FormWrapper>
      </div>
    </div>
  );
}
