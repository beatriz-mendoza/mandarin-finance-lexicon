export function useConfetti() {
  const fire = () => {
    if (navigator.vibrate) navigator.vibrate(40);
  };
  return { fire };
}
