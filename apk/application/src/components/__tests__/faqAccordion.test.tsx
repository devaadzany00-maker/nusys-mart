import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FaqAndFooterSection } from "../FaqAndFooterSection";

describe("FAQ accordion states", () => {
  it("keeps the answer in the expanded item and exposes plus/minus affordances", () => {
    render(<FaqAndFooterSection onSelectProduct={vi.fn()} />);

    const question = screen.getByText(
      "Benarkah cukup bayar sekali tanpa tagihan bulanan?",
    );
    const details = question.closest("details");
    expect(details).not.toBeNull();
    expect(details?.querySelector(".faq-icon-plus")).not.toBeNull();
    expect(details?.querySelector(".faq-icon-minus")).not.toBeNull();
    expect(details?.open).toBe(false);

    fireEvent.click(question);

    expect(details?.open).toBe(true);
    expect(details?.querySelector(".faq-answer")?.textContent).toContain(
      "Tidak ada tagihan per bulan",
    );
  });
});
