import React from "react";
import FormWrapper from "../components/FormWrapper";
import InputField from "../components/InputField";
import SubmitButton from "../components/Submitbutton";

export default function StudentRegistration() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200">
        <h2 className="text-3xl font-semibold mb-8 text-center tracking-tight">
          Student Registration
        </h2>

        <FormWrapper className="space-y-4">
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
