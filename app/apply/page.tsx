export const metadata = {
  title: "Check Your Eligibility — RepLink",
  description: "Answer a few quick questions to check whether you may be eligible for the role.",
};

import EligibilityForm from "@/components/eligibility-quiz";

export default function ApplyPage() {
  return <EligibilityForm />;
}
