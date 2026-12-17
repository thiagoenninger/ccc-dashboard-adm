import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SegmentedControl } from "./SegmentedControl";

const opcoes = [60, 90, 120].map((v) => ({ valor: v, rotulo: `${v} s` }));

describe("SegmentedControl", () => {
  it("grupo rotulado com a opção ativa em aria-pressed", async () => {
    const onChange = vi.fn();
    render(
      <SegmentedControl
        rotulo="Voltar à Home após inatividade"
        opcoes={opcoes}
        valor={90}
        onChange={onChange}
      />,
    );
    expect(
      screen.getByRole("group", { name: "Voltar à Home após inatividade" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "90 s" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "60 s" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    await userEvent.click(screen.getByRole("button", { name: "120 s" }));
    expect(onChange).toHaveBeenCalledWith(120);
  });
});
