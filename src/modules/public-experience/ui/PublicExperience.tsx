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
        <section className={styles.hero} aria-labelledby="venue-hero-title">
          <div className={styles.heroVisual} aria-hidden="true">
            <div className={styles.heroDoorway} />
          </div>

          <div className={styles.heroContent}>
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
          className={styles.experience}
          aria-labelledby="current-scene-title"
        >
          <div
            className={`${styles.sceneVisual} ${styles[currentScene.visualTone]}`}
            aria-hidden="true"
          >
            <div className={styles.depthLayer} />
            <div className={styles.sceneMarker}>{currentScene.title}</div>
          </div>

          <div className={styles.scenePanel}>
            <p className={styles.venueName}>{presentation.venueName}</p>
            <h1 id="current-scene-title">{currentScene.title}</h1>
            <p className={styles.sceneDescription}>{currentScene.description}</p>

            <div className={styles.contextBlock}>
              <span className={styles.sectionLabel}>Атмосфера</span>
              <p>{currentScene.atmosphere}</p>
            </div>

            <div className={styles.navigationBlock}>
              <span className={styles.sectionLabel}>Куди далі</span>
              <div className={styles.hotspots}>
                {currentScene.navigationPoints.map((point) => (
                  <button
                    className={styles.hotspotButton}
                    key={`${currentScene.id}-${point.targetSceneId}`}
                    type="button"
                    onClick={() => handleSceneChange(point.targetSceneId)}
                  >
                    {point.label}
                  </button>
                ))}
              </div>
            </div>

            {currentScene.selectableContexts.length > 0 ? (
              <div className={styles.choiceBlock}>
                <span className={styles.sectionLabel}>Місце, яке може підійти</span>
                <div className={styles.choices}>
                  {currentScene.selectableContexts.map((context) => {
                    const isSelected = selectedContext?.id === context.id;

                    return (
                      <button
                        className={`${styles.choiceButton} ${
                          isSelected ? styles.selectedChoice : ""
                        }`}
                        key={context.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleContextSelect(context)}
                      >
                        <span>{context.label}</span>
                        <small>{context.description}</small>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            <aside className={styles.selectionPanel} aria-live="polite">
              {selectedContext ? (
                <>
                  <span className={styles.sectionLabel}>Ваш вибір</span>
                  <strong>Ви обрали: {selectedContext.label}</strong>
                  <p>
                    Контекст збережено з простору «{selectedContext.sceneTitle}».
                  </p>
                  <button className={styles.disabledButton} type="button" disabled>
                    Бронювання буде наступним кроком
                  </button>
                </>
              ) : (
                <>
                  <span className={styles.sectionLabel}>Ваш вибір</span>
                  <p>
                    Оберіть місце або настрій, який найбільше підходить для
                    вашого вечора.
                  </p>
                </>
              )}
            </aside>
          </div>
        </section>
      )}
    </main>
  );
}
