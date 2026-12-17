import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Status } from "./Status";

describe("Status", () => {
  it.each(["ink", "muted", "warn", "soft"])(
    "tom %s aplica a classe e mantém o texto",
    (tom) => {
      render(<Status tom={tom}>Online</Status>);
      expect(screen.getByText("Online")).toHaveClass("status", tom);
    },
  );
});
