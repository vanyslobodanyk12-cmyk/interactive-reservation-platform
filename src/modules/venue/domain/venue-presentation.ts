import type {
  SceneHotspot,
  SceneHotspotPlacement,
  SceneNode,
  SceneSelectableContext,
  SceneTransition
} from "./scene-engine";

export type { SceneTransition };

export type SceneId =
  | "stumari-entrance"
  | "terrace-entry"
  | "table-1-approach"
  | "table-1-to-table-2-transition"
  | "table-1-view-a"
  | "table-1-view-b"
  | "table-2-approach"
  | "table-2-to-table-3-transition"
  | "table-2-view-a"
  | "table-2-view-b"
  | "table-3-approach"
  | "table-3-to-table-4-transition"
  | "table-3-view-a"
  | "table-3-view-b"
  | "table-4-approach"
  | "table-4-to-table-5-transition"
  | "table-4-view-a"
  | "table-4-view-b"
  | "table-5-approach"
  | "table-5-to-table-6-transition"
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

export type TableProfile = {
  id: string;
  number: number;
  title: string;
  tags?: string[];
  description?: string;
};

export type VenueScene = Omit<
  SceneNode<SceneId>,
  "hotspots" | "mode" | "selectableContexts"
> & {
  description: string;
  visualTone: "entrance" | "hall" | "terrace";
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  imageScale?: number;
  actionLayout?: "spatial" | "actionPanel";
  tableNumber?: number;
  sceneRole?:
    | "exterior"
    | "entry"
    | "table-approach"
    | "table-transition"
    | "table-pov";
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
  tableProfiles?: TableProfile[];
};
