"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type {
  ApartmentSceneId,
  ApartmentWalkthrough as ApartmentWalkthroughData
} from "@/modules/venue/domain/apartment-walkthrough";
import styles from "./ApartmentWalkthrough.module.css";

type ApartmentWalkthroughProps = {
  walkthrough: ApartmentWalkthroughData;
};

export function ApartmentWalkthrough({ walkthrough }: ApartmentWalkthroughProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentSceneId, setCurrentSceneId] = useState<ApartmentSceneId>(
    walkthrough.initialSceneId
  );
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const currentScene = useMemo(
    () =>
      walkthrough.scenes.find((scene) => scene.id === currentSceneId) ??
      walkthrough.scenes[0],
    [currentSceneId, walkthrough.scenes]
  );

  const handleSceneChange = (sceneId: ApartmentSceneId) => {
    setIsImageLoaded(false);
    setCurrentSceneId(sceneId);
    setHasStarted(true);
  };

  useEffect(() => {
    const nextSceneIds = currentScene.hotspots.map((hotspot) => hotspot.targetSceneId);
    const nextImagePaths = walkthrough.scenes
      .filter((scene) => nextSceneIds.includes(scene.id))
      .map((scene) => scene.imagePath);

    nextImagePaths.forEach((imagePath) => {
      const image = new window.Image();
      image.src = imagePath;
    });
  }, [currentScene.hotspots, walkthrough.scenes]);

  return (
    <main className={styles.shell}>
      {!hasStarted ? (
        <section className={styles.stage} aria-labelledby="apartment-demo-title">
          <SceneImage
            alt={walkthrough.headline}
            isLoaded
            priority
            src={
              walkthrough.scenes.find(
                (scene) => scene.id === walkthrough.initialSceneId
              )?.imagePath ?? walkthrough.scenes[0].imagePath
            }
          />

          <div className={styles.heroOverlay}>
            <p className={styles.kicker}>{walkthrough.title}</p>
            <h1 id="apartment-demo-title">{walkthrough.headline}</h1>
            <p>{walkthrough.supportingText}</p>
            <button
              className={styles.primaryButton}
              type="button"
              onClick={() => setHasStarted(true)}
            >
              {walkthrough.primaryCta}
            </button>
          </div>
        </section>
      ) : (
        <section className={styles.stage} aria-labelledby="apartment-scene-title">
          <SceneImage
            alt={currentScene.title}
            isLoaded={isImageLoaded}
            onLoad={() => setIsImageLoaded(true)}
            priority={currentScene.id === walkthrough.initialSceneId}
            src={currentScene.imagePath}
          />

          <div className={styles.sceneHeader}>
            <p className={styles.kicker}>{walkthrough.title}</p>
            <h1 id="apartment-scene-title">{currentScene.title}</h1>
          </div>

          <div className={styles.hotspotLayer} aria-label="Навігація квартирою">
            {currentScene.hotspots.map((hotspot) => (
              <button
                className={`${styles.hotspotButton} ${styles[hotspot.placement]}`}
                key={`${currentScene.id}-${hotspot.targetSceneId}-${hotspot.label}`}
                type="button"
                onClick={() => handleSceneChange(hotspot.targetSceneId)}
              >
                {hotspot.label}
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

type SceneImageProps = {
  alt: string;
  isLoaded: boolean;
  onLoad?: () => void;
  priority?: boolean;
  src: string;
};

function SceneImage({
  alt,
  isLoaded,
  onLoad,
  priority = false,
  src
}: SceneImageProps) {
  return (
    <div className={styles.imageFrame}>
      <Image
        alt={alt}
        className={`${styles.sceneImage} ${isLoaded ? styles.imageLoaded : ""}`}
        fill
        onLoadingComplete={onLoad}
        priority={priority}
        src={src}
      />
    </div>
  );
}
