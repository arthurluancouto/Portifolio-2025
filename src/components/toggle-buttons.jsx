import "../css/toggle-buttons.css";
import { useState, useEffect } from "react";
import { SnowFlake } from "./snow-flake";
import { SunIcon } from "./sun";
import { MoonIcon } from "./moon";

export function ToggleButtons() {
  const savedTheme = localStorage.getItem("selectedTheme");
  const savedSnow = localStorage.getItem("snowEnabled");

  const [theme, setTheme] = useState(savedTheme ?? "dark");
  const [snowEnabled, setSnowEnabled] = useState(
    savedSnow === "true"
  );

  const toggleTheme = (e) => {
    setTheme(e.target.checked ? "dark" : "light");
  };

  const toggleSnow = (e) => {
    setSnowEnabled(e.target.checked);
  };

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("selectedTheme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("snowEnabled", snowEnabled);
  }, [snowEnabled]);

  return (
    <>
      {/* NEVE */}
      {snowEnabled && <snow-fall />}

      <div className="toggle-buttons">
        <button>
          <label htmlFor="snow-toggle-button">
            <SnowFlake></SnowFlake>
          </label>
          <input
            id="snow-toggle-button"
            type="checkbox"
            checked={snowEnabled}
            onChange={toggleSnow}
          />
        </button>

        <button>
          <label htmlFor="theme-toggle-button">
            {theme === "dark" ? <MoonIcon /> : <SunIcon />}
          </label>
          <input
            id="theme-toggle-button"
            type="checkbox"
            checked={theme === "dark"}
            onChange={toggleTheme}
          />
        </button>
      </div>
    </>
  );
}
