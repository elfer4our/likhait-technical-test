import React, { useState } from "react";
import { CATEGORY_EMOJIS } from "../constants/categoryEmojis";
import { COLORS } from "../constants/colors";

interface CategoryData {
  category: string;
  amount: number;
  count: number;
}

interface CategoryBreakdownProps {
  categories: CategoryData[];
  total: number;
  totalCount: number;
  onCategoryAdded?: () => void; // Callback to refresh categories in parent view
}

const CategoryBreakdown: React.FC<CategoryBreakdownProps> = ({
  categories,
  total,
  totalCount,
  onCategoryAdded,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  
  // Modal & Form States for FEATURE-001
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatAmount = (amount: number) => {
    return `$${amount.toFixed(2)}`;
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:3000/api/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ category: { name: newCategoryName } }),
      });

      // Safely read the response text first to avoid crashing on empty bodies
      const responseText = await response.text();
      let data = {};
      
      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch (parseError) {
        // If the server returned HTML or non-json text instead of crashing
        throw new Error(responseText || "Server returned an invalid response.");
      }

      if (!response.ok) {
        const errorMsg = (data as any).errors 
          ? (data as any).errors.join(', ') 
          : 'Failed to create category';
        throw new Error(errorMsg);
      }

      // Reset form and close modal on success
      setNewCategoryName("");
      setIsModalOpen(false);

      if (onCategoryAdded) {
        onCategoryAdded();
      } else {
        window.location.reload();
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerStyle: React.CSSProperties = {
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
  };

  const totalStyle: React.CSSProperties = {
    padding: "16px 24px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    borderBottom: `1px solid ${COLORS.secondary.s04}`,
    background: COLORS.secondary.s01,
  };

  const totalLabelStyle: React.CSSProperties = {
    fontSize: "14px",
    fontWeight: 600,
    color: COLORS.secondary.s08,
    letterSpacing: "0.05em",
  };

  const totalAmountStyle: React.CSSProperties = {
    fontSize: "32px",
    fontWeight: 700,
    color: COLORS.secondary.s10,
  };

  const totalCountStyle: React.CSSProperties = {
    fontSize: "14px",
    color: COLORS.secondary.s07,
  };

  const addCategoryBtnStyle: React.CSSProperties = {
    marginLeft: "auto",
    padding: "8px 14px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontWeight: 600,
    fontSize: "14px",
    cursor: "pointer",
    transition: "background 0.2s",
  };

  const toggleButtonStyle: React.CSSProperties = {
    width: "32px",
    height: "32px",
    background: COLORS.secondary.s03,
    border: "none",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: COLORS.secondary.s08,
    transition: "all 0.2s",
    flexShrink: 0,
  };

  const listStyle: React.CSSProperties = {
    padding: "8px",
  };

  const itemStyle: React.CSSProperties = {
    padding: "16px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: COLORS.secondary.s01,
    borderRadius: "8px",
    marginBottom: "8px",
    transition: "all 0.2s",
  };

  const itemInfoStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  };

  const itemIconStyle: React.CSSProperties = {
    fontSize: "32px",
    width: "48px",
    height: "48px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  };

  const itemDetailsStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  };

  const itemNameStyle: React.CSSProperties = {
    fontSize: "18px",
    fontWeight: 600,
    color: COLORS.secondary.s10,
  };

  const itemCountStyle: React.CSSProperties = {
    fontSize: "14px",
    color: COLORS.secondary.s07,
  };

  const itemAmountStyle: React.CSSProperties = {
    fontSize: "24px",
    fontWeight: 700,
    color: COLORS.secondary.s10,
  };

  return (
    <div style={containerStyle}>
      {/* Header Bar */}
      <div style={totalStyle}>
        <div 
          style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", flex: 1 }}
          onClick={() => setIsCollapsed(!isCollapsed)}
          role="button"
          tabIndex={0}
        >
          <span style={totalLabelStyle}>TOTAL:</span>
          <span style={totalAmountStyle}>{formatAmount(total)}</span>
          <span style={totalCountStyle}>({totalCount} transactions)</span>
        </div>

        {/* Prominent Add Category Button */}
        <button
          style={addCategoryBtnStyle}
          onClick={(e) => {
            e.stopPropagation();
            setIsModalOpen(true);
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#1d4ed8")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#2563eb")}
        >
          + Add Category
        </button>

        {/* Collapse / Expand Toggle Button */}
        <button
          style={toggleButtonStyle}
          aria-label={isCollapsed ? "Expand" : "Collapse"}
          onClick={(e) => {
            e.stopPropagation();
            setIsCollapsed(!isCollapsed);
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            style={{
              transform: isCollapsed ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s",
            }}
          >
            <path d="M8 11l-5-5h10z" />
          </svg>
        </button>
      </div>

      {/* Category Breakdown List */}
      {!isCollapsed && (
        <div style={listStyle}>
          {categories.map((category) => (
            <div key={category.category} style={itemStyle}>
              <div style={itemInfoStyle}>
                <span style={itemIconStyle}>
                  {CATEGORY_EMOJIS[category.category] || "📊"}
                </span>
                <div style={itemDetailsStyle}>
                  <div style={itemNameStyle}>{category.category}</div>
                  <div style={itemCountStyle}>
                    {category.count} transaction{category.count !== 1 ? "s" : ""}
                  </div>
                </div>
              </div>
              <div style={itemAmountStyle}>{formatAmount(category.amount)}</div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Dialog for FEATURE-001 */}
      {isModalOpen && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0, 0, 0, 0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
        }}>
          <div style={{
            background: "white",
            padding: "24px",
            borderRadius: "12px",
            width: "400px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          }}>
            <h3 style={{ margin: "0 0 16px 0", fontSize: "20px", color: COLORS.secondary.s10 }}>
              Create New Category
            </h3>

            {error && (
              <div style={{ color: "#dc2626", fontSize: "14px", marginBottom: "12px" }}>
                {error}
              </div>
            )}

            <form onSubmit={handleCreateCategory}>
              <input
                type="text"
                placeholder="Category Name (e.g., Travel, Pets)"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "6px",
                  border: `1px solid ${COLORS.secondary.s04}`,
                  fontSize: "16px",
                  marginBottom: "20px",
                  boxSizing: "border-box",
                }}
                required
              />

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    padding: "8px 16px",
                    background: COLORS.secondary.s03,
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    padding: "8px 16px",
                    background: "#2563eb",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  {isSubmitting ? "Saving..." : "Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryBreakdown;