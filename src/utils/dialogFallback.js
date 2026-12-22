/**
 * Light-dismiss fallback for <dialog closedby="any"> in browsers without native closedBy support.
 * Uses press + release outside bounding box so text-selection drags never close the modal.
 */
export function attachLightDismissFallback(dialogEl) {
  if (!dialogEl || 'closedBy' in HTMLDialogElement.prototype) {
    return () => {};
  }

  const isOutside = (event) => {
    const rect = dialogEl.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  let pressedOutside = false;
  const onPointerDown = (e) => {
    pressedOutside = isOutside(e);
  };
  const onPointerUp = (e) => {
    if (pressedOutside && isOutside(e)) {
      dialogEl.close();
    }
    pressedOutside = false;
  };

  dialogEl.addEventListener('pointerdown', onPointerDown);
  dialogEl.addEventListener('pointerup', onPointerUp);

  return () => {
    dialogEl.removeEventListener('pointerdown', onPointerDown);
    dialogEl.removeEventListener('pointerup', onPointerUp);
  };
}
