import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InlineMessage } from "./InlineMessage";

describe("InlineMessage", () => {
  it("erro é um alerta; info é status", () => {
    render(
      <>
        <InlineMessage tom="erro">
          Sem conexão. Verifique a internet e tente de novo.
        </InlineMessage>
        <InlineMessage>Enviando 2 de 5…</InlineMessage>
      </>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Sem conexão");
    expect(screen.getByRole("status")).toHaveTextContent("Enviando 2 de 5…");
  });
});
