"use client";

import { useMemo, useState } from "react";
import type {
  SceneId,
  SelectableContext,
  VenuePresentation
} from "@/modules/venue/domain/venue-presentation";
import styles from "./PublicExperience.module.css";

type PublicExperienceProps = {
  presentation: VenuePresentation;
};

type SelectedContext = SelectableContext & {
  sceneTitle: string;
};

export function PublicExperience({ presentation }: PublicExperienceProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentSceneId, setCurrentSceneId] = useState<SceneId>(
    presentation.initialSceneId
  );
  const [selectedContext, setSelectedContext] =
    useState<SelectedContext | null>(null);

  const currentScene = useMemo(
    () =>
      presentation.scenes.find((scene) => scene.id === currentSceneId) ??
      presentation.scenes[0],
    [currentSceneId, presentation.scenes]
  );

  const handleSceneChange = (sceneId: SceneId) => {
    setCurrentSceneId(sceneId);
  };

  const handleContextSelect = (context: SelectableContext) => {
    setSelectedContext({
      ...context,
      sceneTitle: currentScene.title
    });
  };

  return (
    <main className={styles.shell}>
      {!hasStarted ? (
        <section
          className={`${styles.sceneStage} ${styles.heroStage}`}
          aria-labelledby="venue-hero-title"
        >
          <div className={`${styles.sceneBackdrop} ${styles.entrance}`}>
            <div className={styles.venueDepth} aria-hidden="true" />
          </div>

          <div className={styles.heroOverlay}>
            <p className={styles.venueName}>{presentation.venueName}</p>
            <h1 id="venue-hero-title">{presentation.headline}</h1>
            <p className={styles.heroText}>{presentation.supportingText}</p>
            <button
              className={styles.primaryButton}
              type="button"
              onClick={() => setHasStarted(true)}
            >
              {presentation.primaryCta}
            </button>
          </div>
        </section>
      ) : (
        <section
          className={styles.sceneStage}
          aria-labelledby="current-scene-title"
        >
          <div
            className={`${styles.sceneBackdrop} ${styles[currentScene.visualTone]}`}
            aria-hidden="true"
          >
            <div className={styles.venueDepth} />
          </div>

          <div className={styles.sceneHeader}>
            <p className={styles.venueName}>{presentation.venueName}</p>
            <h1 id="current-scene-title">{currentScene.title}</h1>
            <p>{currentScene.description}</p>
          </div>

          <p className={styles.atmosphereHint}>{currentScene.atmosphere}</p>

          <div className={styles.hotspotLayer} aria-label="Навігація простором">
            {currentScene.navigationPoints.map((point) => (
              <button
                className={`${styles.hotspotButton} ${styles[point.placement]}`}
                key={`${currentScene.id}-${point.targetSceneId}`}
                type="button"
                onClick={() => handleSceneChange(point.targetSceneId)}
              >
                {point.label}
              </button>
            ))}
          </div>

          {currentScene.selectableContexts.length > 0 ? (
            <div className={styles.contextLayer} aria-label="Вибір місця">
              {currentScene.selectableContexts.map((context) => {
                const isSelected = selectedContext?.id === context.id;

                return (
                  <button
                    className={`${styles.contextButton} ${
                      styles[context.placement]
                    } ${isSelected ? styles.selectedContext : ""}`}
                    key={context.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleContextSelect(context)}
                  >
                    <span>{context.label}</span>
                    <small>{context.hint}</small>
                  </button>
                );
              })}
            </div>
          ) : null}

          {selectedContext ? (
            <aside className={styles.selectionBar} aria-live="polite">
              <strong>Ви обрали: {selectedContext.label}</strong>
              <button className={styles.disabledButton} type="button" disabled>
                Бронювання буде наступним кроком
              </button>
            </aside>
          ) : null}
        </section>
      )}
    </main>
  );
}
