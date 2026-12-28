import type {Validators} from "@skedwards88/shared-components/src/logic/validators";
import {
  isArrayOf,
  isBoolean,
  isNonNegativeInteger,
  isString,
  optional,
  validateObject,
} from "@skedwards88/shared-components/src/logic/validators";
import type {Bonuses, GameState, LetterData} from "./gameInit";
import {isLetterQu} from "@skedwards88/word_logic";

function isBasicBonus(input: unknown): input is Bonuses["shuffle"] {
  return validateObject(input, {
    number: isNonNegativeInteger,
    active: isBoolean,
  });
}

function isSwapBonus(input: unknown): input is Bonuses["swap"] {
  return validateObject(input, {
    number: isNonNegativeInteger,
    active: isBoolean,
    firstIndex: (input) => optional(input, isNonNegativeInteger),
  });
}

function isBonuses(input: unknown): input is Bonuses {
  return validateObject(input, {
    shuffle: isBasicBonus,
    remove: isBasicBonus,
    swap: isSwapBonus,
  });
}

function isLetterData(input: unknown): input is LetterData {
  return validateObject(input, {
    letter: isLetterQu,
    id: isString,
    colorIndex: isNonNegativeInteger,
    previousIndex: (input) => optional(input, isNonNegativeInteger),
  });
}

const gameValidators: Validators<GameState> = {
  wordInProgress: isBoolean,
  bonusText: isString,
  result: isString,
  numColumns: isNonNegativeInteger,
  numRows: isNonNegativeInteger,
  latestBreakingChange: isNonNegativeInteger,
  lastInvalidWord: (input): input is string | null =>
    input === null || typeof input === "string",
  colors: (input) => isArrayOf(input, isString, false),
  playedIndexes: (input) => isArrayOf(input, isNonNegativeInteger, true),
  progress: (input) => isArrayOf(input, isNonNegativeInteger, false),
  bonuses: isBonuses,
  letterData: (input) => isArrayOf(input, isLetterData, false),
};

function isGame(input: unknown): input is GameState {
  return validateObject(input, gameValidators);
}

export function guardGame(input: unknown): GameState | undefined {
  return isGame(input) ? input : undefined;
}
