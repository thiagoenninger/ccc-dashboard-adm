import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Field } from "../Field/Field";
import { PasswordInput } from "./PasswordInput";

describe("PasswordInput", () => {
  it("alterna entre mostrar e ocultar a senha", async () => {
    render(
      <Field rotulo="Senha">
        {(a11y) => (
          <PasswordInput {...a11y} value="segredo" onChange={() => {}} />
        )}
      </Field>,
    );
    const campo = screen.getByLabelText("Senha");
    expect(campo).toHaveAttribute("type", "password");
    expect(campo).toHaveAttribute("autocomplete", "current-password");
    await userEvent.click(
      screen.getByRole("button", { name: "Mostrar senha" }),
    );
    expect(campo).toHaveAttribute("type", "text");
    expect(
      screen.getByRole("button", { name: "Ocultar senha" }),
    ).toHaveAttribute("aria-pressed", "true");
  });
});
