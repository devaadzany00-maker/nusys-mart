import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PwaInstallButton } from "../PwaInstallButton";

describe("PwaInstallButton Nusys Mart", () => {
  it("merender tombol instalasi dan membuka panduan manual HP/Laptop", () => {
    render(<PwaInstallButton />);
    const btn = screen.getByRole("button", { name: /Instal Nusys Mart/i });
    expect(btn).toBeTruthy();
    expect(screen.getByText("Pasang App")).toBeTruthy();
    fireEvent.click(btn);
    expect(
      screen.getByRole("dialog", { name: /Cara Pasang Nusys Mart/i }),
    ).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: /Tutup panduan instalasi/i }),
    );
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
