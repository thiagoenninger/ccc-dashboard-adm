import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { SearchInput } from "./SearchInput";

function Exemplo() {
  const [v, setV] = useState("");
  return (
    <SearchInput
      rotulo="Buscar por título ou curadoria"
      placeholder="Buscar por título ou curadoria"
      value={v}
      onChange={setV}
    />
  );
}

describe("SearchInput", () => {
  it("é uma busca rotulada e controlada", async () => {
    render(<Exemplo />);
    const busca = screen.getByRole("searchbox", {
      name: "Buscar por título ou curadoria",
    });
    await userEvent.type(busca, "serra");
    expect(busca).toHaveValue("serra");
  });
});
