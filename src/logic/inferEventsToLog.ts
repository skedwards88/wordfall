import type {GameState} from "./gameInit";

export function inferEventsToLog(
  oldState: GameState,
  newState: GameState,
): {
  eventName: string;
  eventInfo?: object;
}[] {
  const analyticsToLog = [];

  // If a new color was added, infer level completion
  if (oldState.colors.length < newState.colors.length) {
    analyticsToLog.push({
      eventName: "new_level",
      eventInfo: {
        level: oldState.colors.length,
      },
    });
  }

  // If colors reset to 1, infer new game
  if (newState.colors.length === 1 && oldState.colors.length !== 1) {
    analyticsToLog.push({eventName: "new_game"});
  }

  // If they found an invalid word
  if (
    newState.lastInvalidWord != null &&
    newState.lastInvalidWord !== oldState.lastInvalidWord
  ) {
    analyticsToLog.push({
      eventName: "unknown_word",
      eventInfo: {
        word: newState.lastInvalidWord,
      },
    });
  }

  return analyticsToLog;
}
