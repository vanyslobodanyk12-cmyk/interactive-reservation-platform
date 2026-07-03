export type SceneId = "entrance" | "main-hall" | "terrace";

export type NavigationPoint = {
  label: string;
  targetSceneId: SceneId;
  placement: "center" | "left" | "right" | "bottomLeft" | "bottomRight";
};

export type SelectableContext = {
  id: string;
  label: string;
  hint: string;
  placement: "left" | "right" | "bottom";
};

export type VenueScene = {
  id: SceneId;
  title: string;
  description: string;
  atmosphere: string;
  visualTone: "entrance" | "hall" | "terrace";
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
