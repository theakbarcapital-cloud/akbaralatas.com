import React, { useEffect, useState } from "react";
import { Board } from "./Board";
import { Editor } from "./Editor";

const parse = () => {
  const parts = window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  return parts[0] === "ep" && parts[1] ? { id: parts[1], tab: parts[2] || "shot" } : null;
};

export const App: React.FC = () => {
  const [route, setRoute] = useState(parse());
  useEffect(() => {
    const on = () => setRoute(parse());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route ? <Editor id={route.id} tab={route.tab} /> : <Board />;
};
