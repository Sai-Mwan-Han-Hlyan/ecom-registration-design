import React from "react";
import FormWrapper from "../components/FormWrapper";
import InputField from "../components/InputField";
import SubmitButton from "../components/Submitbutton";

export default function GeneralUserRegistration() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">
          General User Registration
        </h2>
        <FormWrapper>
          <InputField label="First Name" />
          <InputField label="Last Name" />
          <InputField label="Email" type="email" />
          <InputField label="Phone" />
          <InputField label="Password" type="password" />
          <InputField label="National ID" />
          <InputField label="Date of Birth" type="date" />
          <SubmitButton color="blue">Register</SubmitButton>
        </FormWrapper>
      </div>
    </div>
  );
}
