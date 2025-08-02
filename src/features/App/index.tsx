import { useState, FC, lazy, Suspense } from "react";

import { Mode } from "../../interface/general.types";

import {
  AppHeader,
  Header,
  ControlsContainer,
  ChangeModeButton,
} from "./style";

const Preferences = lazy(() => import("../Preferences/index"));
const Suggester = lazy(() => import("../Suggester"));
const renderLoader = () => <p>Loading</p>;

const App: FC = () => {
  const [mode, setMode] = useState<Mode>("suggester");

  const handleModeChange = () => {
    setMode((prev) => {
      if (prev === "suggester") {
        return "preferences";
      } else {
        return "suggester";
      }
    });
  };

  return (
    <AppHeader>
      <Header>Find A Film</Header>

      <ControlsContainer className="options-container">
        <ChangeModeButton onClick={handleModeChange}>
          {mode === "suggester" ? "View Preferences" : "Get Suggestions"}
        </ChangeModeButton>
      </ControlsContainer>

      {mode === "suggester" ? (
        <Suspense fallback={renderLoader()}>
          <Suggester mode={mode} />
        </Suspense>
      ) : (
        <Suspense fallback={renderLoader()}>
          <Preferences />
        </Suspense>
      )}
    </AppHeader>
  );
};

export default App;
