import { createContext } from "react";

// The fill of the paper shading. Each mascot has its own: Safari drops it when
// it belongs to another mascot that is hidden.
export const FoldContext = createContext("none");
