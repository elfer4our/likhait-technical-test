/**
 * Form component for adding/editing expenses
 */

import React from "react";
import { ExpenseFormData } from "../types";
import { EXPENSE_CATEGORIES } from "../constants/categories";
import { TextField, SelectBox, Button } from "../vibes";
import { useExpenseForm } from "../hooks/useExpenseForm";

  // 1. Identify the true local time zone dynamically (e.g., 'Asia/Bangkok')
  const localTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  // 2. Format the date as strictly YYYY-MM-DD within that specific time zone
  // Note: 'en-CA' (Canadian English) is a great developer trick because its default format is YYYY-MM-DD!
  const today = new Date().toLocaleDateString('en-CA', { timeZone: localTimeZone });

  // Local error state in case they type a future date manually
  const [localDateError, setLocalDateError] = useState("");

  // Wrapper for submit to validate the date first
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.date > today) {
      setLocalDateError("Expense date cannot be in the future.");
      return;
    }
    setLocalDateError("");
    handleSubmit(e); // Calls your original submit function
  };

interface ExpenseFormProps {
  initialData?: Partial<ExpenseFormData>;
  onSubmit: (data: ExpenseFormData) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
}

export function ExpenseForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Add Expense",
}: ExpenseFormProps) {
  const { formData, errors, isSubmitting, handleChange, handleSubmit } =
    useExpenseForm({
      initialData,
      onSubmit,
    });

  const formStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  const buttonGroupStyle: React.CSSProperties = {
    display: "flex",
    gap: "0.5rem",
    marginTop: "0.5rem",
  };

  const categoryOptions = EXPENSE_CATEGORIES.map((category) => ({
    value: category,
    label: category,
  }));

  return (
    <form onSubmit={handleFormSubmit} style={formStyle}>
      <TextField
        label="Amount"
        type="number"
        step="0.01"
        placeholder="0.00"
        value={formData.amount}
        onChange={(e) => handleChange("amount", e.target.value)}
        error={errors.amount}
        fullWidth
        required
      />

      <TextField
        label="Description"
        type="text"
        placeholder="Enter description"
        value={formData.description}
        onChange={(e) => handleChange("description", e.target.value)}
        error={errors.description}
        fullWidth
        required
      />

      <SelectBox
        label="Category"
        options={categoryOptions}
        value={formData.category}
        onChange={(e) => handleChange("category", e.target.value)}
        error={errors.category}
        fullWidth
        required
      />

      <TextField
        label="Date"
        type="date"
        value={formData.date || today} // Defaults to today if empty!
        max={today}                    // HTML5 validation: Grays out future dates in picker
        onChange={(e) => {
          setLocalDateError("");       // Clear error when user types
          handleChange("date", e.target.value);
        }}
        error={errors.date || localDateError} // Show custom error if date is invalid
        fullWidth
        required
      />

      <div style={buttonGroupStyle}>
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          fullWidth
        >
          {isSubmitting ? "Submitting..." : submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
