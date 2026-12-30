import {accessIndexSafely, type LetterQu} from "@skedwards88/word_logic";
import React from "react";
import type {ReducerPayload} from "../logic/gameReducer";
import type {LetterData} from "../logic/gameInit";

function Letter({
  letter,
  color,
  letterIsSelected,
  index,
  dispatchGameState,
  wordInProgress,
  fallRows,
  startOpacity,
  shouldFall,
}: {
  letter: LetterQu;
  color: string;
  letterIsSelected: boolean;
  index: number;
  dispatchGameState: React.Dispatch<ReducerPayload>;
  wordInProgress: boolean;
  fallRows: number;
  startOpacity: number;
  shouldFall: boolean;
}): React.JSX.Element {
  function handlePointerDown(event: React.PointerEvent, index: number): void {
    event.preventDefault();

    event.currentTarget.releasePointerCapture(event.pointerId);

    dispatchGameState({
      action: "startWord",
      letterIndex: index,
    });
  }

  function handlePointerEnter(event: React.PointerEvent, index: number): void {
    event.preventDefault();

    if (wordInProgress) {
      dispatchGameState({
        action: "updateWord",
        letterIndex: index,
      });
    }
  }

  function handlePointerUp(event: React.PointerEvent): void {
    event.preventDefault();

    event.stopPropagation();

    dispatchGameState({
      action: "endWord",
    });
  }

  function handleClick(event: React.MouseEvent): void {
    // Stop clicking a letter from bubbling up to the wider click event and cancelling a bonus
    event.preventDefault();
    event.stopPropagation();
  }

  let className = "letter";

  if (letterIsSelected) {
    className += " selected";
  }

  if (shouldFall) {
    className += " animateFall";
  }

  const style = {
    backgroundColor: color,
    "--fallRows": fallRows,
    "--startOpacity": startOpacity,
  };

  return (
    <div
      className={className}
      style={style}
      onPointerDown={(e) => {
        handlePointerDown(e, index);
      }}
      onPointerEnter={(e) => {
        handlePointerEnter(e, index);
      }}
      onPointerUp={(e) => {
        handlePointerUp(e);
      }}
      onClick={(e) => {
        handleClick(e);
      }}
      draggable={false}
    >
      {letter}
    </div>
  );
}

export default function Board({
  letterData,
  playedIndexes,
  swapBonusIndex,
  dispatchGameState,
  colors,
  numRows,
  wordInProgress,
}: {
  letterData: LetterData[];
  playedIndexes: number[];
  swapBonusIndex: number | undefined;
  dispatchGameState: React.Dispatch<ReducerPayload>;
  colors: string[];
  numRows: number;
  wordInProgress: boolean;
}): React.JSX.Element {
  const board = letterData.map((letterDatum, index) => {
    const row = Math.floor(index / numRows);

    const diff =
      letterDatum.previousIndex === undefined
        ? NaN
        : row - Math.floor(letterDatum.previousIndex / numRows);

    return (
      <Letter
        letter={letterDatum.letter}
        color={accessIndexSafely(colors, letterDatum.colorIndex)}
        letterIsSelected={
          playedIndexes.includes(index) || swapBonusIndex === index
        }
        index={index}
        dispatchGameState={dispatchGameState}
        key={letterDatum.id}
        wordInProgress={wordInProgress}
        fallRows={diff >= 0 ? diff : row + 1}
        startOpacity={diff >= 0 ? 1 : 0}
        shouldFall={diff !== 0}
      />
    );
  });

  return <div id="board">{board} </div>;
}
