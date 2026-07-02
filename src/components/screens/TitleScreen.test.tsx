import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { TitleScreen } from "@/components/screens/TitleScreen";

describe("TitleScreen", () => {
  it("shows the title actions and calls onStart", () => {
    const onStart = vi.fn();
    render(<TitleScreen onStart={onStart} />);

    expect(screen.getByText("Claude Code Neon Quest")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "はじめる" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "つづきから" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "章選択" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "はじめる" }));
    expect(onStart).toHaveBeenCalledOnce();
  });
});
