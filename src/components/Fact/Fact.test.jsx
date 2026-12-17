import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Fact, FactGrid } from "./Fact";

describe("Fact", () => {
  it("lista de definições com rótulo e valor", () => {
    render(
      <FactGrid>
        <Fact rotulo="Identificação">EE-SALA01</Fact>
        <Fact rotulo="Versão do aplicativo">1.0.3</Fact>
      </FactGrid>,
    );
    expect(screen.getAllByRole("term")).toHaveLength(2);
    expect(screen.getByText("EE-SALA01").tagName).toBe("DD");
  });
});
