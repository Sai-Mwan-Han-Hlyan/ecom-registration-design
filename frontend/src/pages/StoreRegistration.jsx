import React from "react";
import FormWrapper from "../components/FormWrapper";
import InputField from "../components/InputField";
import SubmitButton from "../components/Submitbutton";

export default function StoreRegistration() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Store / Business Registration
        </h2>
        <FormWrapper>
          <InputField label="Operator Name" />
          <InputField label="Business Name" />
          <InputField label="Email" type="email" />
          <InputField label="Phone" />
          <InputField label="Password" type="password" />
          <InputField label="Registration Number" />
          <InputField label="Legal Documents URL" />
          <SubmitButton color="purple">Register</SubmitButton>
        </FormWrapper>
      </div>
    </div>
  );
}
