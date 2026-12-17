import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TimelineBar } from "./TimelineBar";

describe("TimelineBar", () => {
  it.each([
    ["em-cartaz", "Em cartaz"],
    ["agendada", "Agendada"],
    ["rascunho", "Rascunho"],
  ])("%s tem rótulo escrito e posição pelas datas", (estado, rotulo) => {
    render(<TimelineBar estado={estado} inicio={19.5} largura={30} />);
    const barra = screen.getByText(rotulo);
    expect(barra).toHaveClass(estado);
    expect(barra).toHaveStyle({ left: "19.5%", width: "30%" });
  });
});
