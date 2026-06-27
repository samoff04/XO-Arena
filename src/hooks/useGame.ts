import useGameStore from "../store/gameStore";

export function useGame() {
  const store = useGameStore();

  const startGame = () => {
    store.resetGame();
    useGameStore.setState({ phase: "playing" });
  };

  const canMove = (index: number): boolean => {
    const { board, phase, mode, currentPlayer, isAiThinking } = store;
    if (phase !== "playing") return false;
    if (board[index]) return false;
    if (isAiThinking) return false;
    if (mode === "ai" && currentPlayer !== "X") return false;
    return true;
  };

  return { ...store, startGame, canMove };
}