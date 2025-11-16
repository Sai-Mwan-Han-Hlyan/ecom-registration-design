import React from "react";
import FormWrapper from "../components/FormWrapper";
import InputField from "../components/InputField";
import SubmitButton from "../components/Submitbutton";

export default function StoreRegistration() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200">
        <h2 className="text-3xl font-semibold mb-8 text-center tracking-tight">
          Store / Business Registration
        </h2>

        <FormWrapper className="space-y-4">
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
