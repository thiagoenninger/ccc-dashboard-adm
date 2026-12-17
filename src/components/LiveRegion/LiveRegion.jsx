import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden";

export function LiveRegion({ mensagem }) {
  return (
    <VisuallyHidden as="p" role="status" aria-live="polite" aria-atomic="true">
      {mensagem}
    </VisuallyHidden>
  );
}
