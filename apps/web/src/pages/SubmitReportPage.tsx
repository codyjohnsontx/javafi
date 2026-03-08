import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { ReportForm } from "../components/reports/ReportForm.js";
import { EmptyState } from "../components/ui/EmptyState.js";
import { useShop } from "../hooks/useShop.js";
import { useSubmitReport } from "../hooks/useSubmitReport.js";
import { ApiRequestError } from "../lib/api.js";
import type { CreateSpeedReportInput } from "../lib/contracts.js";

export const SubmitReportPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const shop = useShop(slug);
  const submitReport = useSubmitReport(slug);
  const [errorMessage, setErrorMessage] = useState<string>();

  const handleSubmit = async (input: CreateSpeedReportInput) => {
    setErrorMessage(undefined);

    try {
      await submitReport.mutateAsync(input);
      navigate(`/shops/${slug}`);
    } catch (error) {
      if (error instanceof ApiRequestError) {
        setErrorMessage(error.message);
        return;
      }

      setErrorMessage("Could not submit the report. Please try again.");
    }
  };

  if (shop.isLoading) {
    return <p className="text-[var(--muted)]">Loading shop details...</p>;
  }

  if (shop.isError || !shop.data) {
    return (
      <EmptyState
        title="Could not load this coffee shop"
        description="Go back to the shop list, pick a valid cafe, and try your report again."
      />
    );
  }

  return (
    <div className="space-y-6">
      <Link to={`/shops/${shop.data.slug}`} className="text-sm font-semibold text-[var(--ink)] underline decoration-[var(--accent)] underline-offset-4">
        Back to shop detail
      </Link>
      <ReportForm
        shopName={shop.data.name}
        isPending={submitReport.isPending}
        errorMessage={errorMessage}
        onSubmit={handleSubmit}
      />
    </div>
  );
};
