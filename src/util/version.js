const KEY = "version";

// The address of each version
export const VERSION_ONE = "/home";
export const VERSION_TWO = "/layers";

// The main address opens the version the visitor used last
export const getSavedVersion = () =>
  localStorage.getItem(KEY) === VERSION_TWO ? VERSION_TWO : VERSION_ONE;

export const saveVersion = (path) => localStorage.setItem(KEY, path);

// Version 2 is a separate download, so version 1 stays as light as it was.
// The version 2 button calls this early, to have it ready when it is clicked.
export const loadVersionTwo = () => import("../v2/HomeV2");
