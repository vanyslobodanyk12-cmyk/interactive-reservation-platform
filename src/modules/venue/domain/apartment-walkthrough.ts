import type {
  SceneHotspot,
  SceneHotspotPlacement,
  SceneNode
} from "./scene-engine";

export type ApartmentSceneId =
  | "entrance-door"
  | "entry-hall"
  | "laundry"
  | "wardrobe"
  | "corridor-main"
  | "bathroom"
  | "kitchen"
  | "corridor-turn"
  | "office-main"
  | "office-sofa"
  | "office-tv"
  | "office-balcony"
  | "office-balcony-view"
  | "bedroom-main"
  | "bedroom-tv"
  | "bedroom-bed-view"
  | "bedroom-bed-close"
  | "bedroom-balcony"
  | "bedroom-balcony-view";

export type ApartmentHotspotPlacement = Extract<
  SceneHotspotPlacement,
  "center" | "left" | "right" | "forward" | "back"
>;

export type ApartmentHotspot = SceneHotspot<ApartmentSceneId> & {
  placement: ApartmentHotspotPlacement;
};

export type ApartmentScene = Omit<SceneNode<ApartmentSceneId>, "hotspots"> & {
  imagePath: string;
  hotspots: ApartmentHotspot[];
};

export type ApartmentWalkthrough = {
  title: string;
  headline: string;
  supportingText: string;
  primaryCta: string;
  initialSceneId: ApartmentSceneId;
  scenes: ApartmentScene[];
};
