import Share from "@skedwards88/shared-components/src/components/Share";
import {isRunningStandalone} from "@skedwards88/shared-components/src/logic/isRunningStandalone";
import {useMetadataContext} from "@skedwards88/shared-components/src/components/MetadataContextProvider";
import type {DisplayState} from "./App";
import type {ReducerPayload} from "../logic/gameReducer";

export default function ControlBar({
  dispatchGameState,
  setDisplay,
}: {
  dispatchGameState: React.Dispatch<ReducerPayload>;
  setDisplay: React.Dispatch<React.SetStateAction<DisplayState>>;
}): React.JSX.Element {
  const {userId, sessionId} = useMetadataContext();

  return (
    <div id="controls">
      <button
        id="newGameButton"
        onClick={() => {
          dispatchGameState({
            action: "newGame",
          });

          setDisplay("game");
        }}
      />

      <button
        id="infoButton"
        onClick={() => {
          setDisplay("info");
        }}
      />

      <button
        id="heartButton"
        onClick={() => {
          setDisplay("heart");
        }}
      />

      <Share
        appName="Wordfall"
        text="Check out this word game!"
        url="https://wordfall.twistedtrailgames.com/"
        origin="control bar"
        id="shareButton"
        userId={userId}
        sessionId={sessionId}
      />

      {!isRunningStandalone() ? (
        <button
          id="installButton"
          onClick={() => {
            setDisplay("installOverview");
          }}
        />
      ) : null}
    </div>
  );
}
