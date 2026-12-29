import type {
  IFlowEdge,
  IFlowToggles,
  IPoint,
  ISimWindow,
  WindowId,
} from "../model/types";

export const getFlowEdges = (toggles: IFlowToggles): IFlowEdge[] => {
  if (!toggles.serverRender) {
    return toggles.dbSave
      ? [
          { from: "attacker", to: "database", label: "store" },
          { from: "database", to: "client", label: "load" },
        ]
      : [{ from: "attacker", to: "client", label: "insert" }];
  }

  if (toggles.dbSave) {
    return [
      { from: "attacker", to: "database", label: "store" },
      { from: "database", to: "server", label: "load" },
      { from: "server", to: "client", label: "html" },
    ];
  }

  return [
    { from: "attacker", to: "server", label: "request" },
    { from: "server", to: "client", label: "html" },
  ];
};

export const getInactiveWindows = (toggles: IFlowToggles): Set<WindowId> => {
  const inactive = new Set<WindowId>();
  if (!toggles.dbSave) inactive.add("database");
  if (!toggles.serverRender) inactive.add("server");
  return inactive;
};

/** 화살표가 창의 옆면에서 나가는지, 위아래 면에서 나가는지 */
export type TEdgeAxis = "horizontal" | "vertical";

/** 나란히 놓인 창은 옆으로, 위아래나 대각선에 놓인 창은 위아래로 잇는다. */
export const getEdgeAxis = (from: ISimWindow, to: ISimWindow): TEdgeAxis => {
  const dy = Math.abs(to.y + to.height / 2 - (from.y + from.height / 2));
  return dy < (from.height + to.height) / 4 ? "horizontal" : "vertical";
};

export const getAnchor = (
  win: ISimWindow,
  target: ISimWindow,
  axis: TEdgeAxis
): IPoint => {
  const cx = win.x + win.width / 2;
  const cy = win.y + win.height / 2;
  const tx = target.x + target.width / 2;
  const ty = target.y + target.height / 2;

  if (axis === "horizontal") {
    return { x: tx > cx ? win.x + win.width : win.x, y: cy };
  }

  return { x: cx, y: ty > cy ? win.y + win.height : win.y };
};

export const buildPath = (from: IPoint, to: IPoint, axis: TEdgeAxis) => {
  if (axis === "vertical") {
    const midY = (from.y + to.y) / 2;
    return `M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}`;
  }
  const midX = (from.x + to.x) / 2;
  return `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;
};

export const midpoint = (from: IPoint, to: IPoint): IPoint => ({
  x: (from.x + to.x) / 2,
  y: (from.y + to.y) / 2,
});
