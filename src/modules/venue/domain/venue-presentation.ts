import type {
  SceneHotspot,
  SceneHotspotPlacement,
  SceneNode,
  SceneSelectableContext
} from "./scene-engine";

export type SceneId =
  | "stumari-entrance"
  | "terrace-entry"
  | "table-1-approach"
  | "table-1-view-a"
  | "table-1-view-b"
  | "table-2-approach"
  | "table-2-view-a"
  | "table-2-view-b"
  | "table-3-approach"
  | "table-3-view-a"
  | "table-3-view-b"
  | "table-4-approach"
  | "table-4-view-a"
  | "table-4-view-b"
  | "table-5-approach"
  | "table-5-view-a"
  | "table-5-view-b"
  | "table-6-approach"
  | "table-6-view-a"
  | "table-6-view-b";

export type NavigationPoint = SceneHotspot<SceneId> & {
  placement: Extract<
    SceneHotspotPlacement,
    "center" | "left" | "right" | "bottomLeft" | "table"
  >;
};

export type SelectableContext = SceneSelectableContext;

export type VenueScene = Omit<
  SceneNode<SceneId>,
  "hotspots" | "mode" | "selectableContexts"
> & {
  description: string;
  visualTone: "entrance" | "hall" | "terrace";
  tableNumber?: number;
  sceneRole?: "exterior" | "entry" | "table-approach" | "table-pov";
  navigationPoints: NavigationPoint[];
  selectableContexts: SelectableContext[];
};

export type VenuePresentation = {
  venueName: string;
  headline: string;
  supportingText: string;
  primaryCta: string;
  initialSceneId: SceneId;
  scenes: VenueScene[];
};
