export type SceneMode = "static" | "panorama";

export type SceneHotspotPlacement =
  | "center"
  | "left"
  | "right"
  | "forward"
  | "bottomLeft"
  | "back"
  | "table";

export type SceneTransition = "forward" | "back" | "inspect" | "switch";

export type SceneHotspot<SceneId extends string> = {
  label: string;
  targetSceneId: SceneId;
  placement: SceneHotspotPlacement;
  transition?: SceneTransition;
  disabled?: boolean;
  disabledHint?: string;
};

export type SceneSelectableContext = {
  id: string;
  label: string;
  hint: string;
  placement: "left" | "right" | "bottom";
  tableNumber?: number;
};

export type SceneNode<SceneId extends string> = {
  id: SceneId;
  title: string;
  imagePath?: string;
  mode?: SceneMode;
  hotspots: SceneHotspot<SceneId>[];
  selectableContexts?: SceneSelectableContext[];
};
