import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LoadingState } from "./LoadingState";

describe("LoadingState", () => {
  it("só aparece depois do atraso", () => {
    vi.useFakeTimers();
    render(<LoadingState />);
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
    act(() => vi.advanceTimersByTime(300));
    expect(screen.getByRole("status")).toHaveTextContent("Carregando…");
    vi.useRealTimers();
  });
});
