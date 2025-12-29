import React from "react";

export default function Theme() {
  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1 rounded-md bg-neutral-200 dark:bg-neutral-700 text-sm"
    >
      Theme
    </button>
  );
}
