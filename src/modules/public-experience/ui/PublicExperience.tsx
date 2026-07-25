"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  SceneTransition,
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
  const [reservationIntentStarted, setReservationIntentStarted] =
    useState(false);
  const [sceneTransition, setSceneTransition] =
    useState<SceneTransition>("forward");
  const [sceneEntered, setSceneEntered] = useState(true);

  const scenesById = useMemo(
    () => new Map(presentation.scenes.map((scene) => [scene.id, scene])),
    [presentation.scenes]
  );
  const currentScene = useMemo(
    () => scenesById.get(currentSceneId) ?? presentation.scenes[0],
    [currentSceneId, presentation.scenes, scenesById]
  );
  const initialScene = useMemo(
    () =>
      scenesById.get(presentation.initialSceneId) ?? presentation.scenes[0],
    [presentation.initialSceneId, presentation.scenes, scenesById]
  );
  const usesActionPanel = currentScene.actionLayout === "actionPanel";
  const routeActionPoints = usesActionPanel
    ? currentScene.navigationPoints.filter(
        (point) => point.placement !== "bottomLeft"
      )
    : [];
  const routeSelectContexts = usesActionPanel
    ? currentScene.selectableContexts
    : [];
  const selectedContextBelongsToCurrentScene = selectedContext
    ? currentScene.selectableContexts.some(
        (context) => context.id === selectedContext.id
      )
    : false;
  const spatialNavigationPoints = usesActionPanel
    ? currentScene.navigationPoints.filter((point) => point.placement === "bottomLeft")
    : currentScene.navigationPoints;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setSceneEntered(true));

    return () => window.cancelAnimationFrame(frame);
  }, [currentScene.id, hasStarted]);

  useEffect(() => {
    const sceneIdsToPreload = new Set<SceneId>();

    currentScene.navigationPoints.forEach((point) => {
      sceneIdsToPreload.add(point.targetSceneId);
    });

    presentation.scenes.forEach((scene) => {
      const returnsToCurrentScene = scene.navigationPoints.some(
        (point) => point.targetSceneId === currentScene.id
      );

      if (returnsToCurrentScene) {
        sceneIdsToPreload.add(scene.id);
      }
    });

    sceneIdsToPreload.forEach((sceneId) => {
      const imagePath = scenesById.get(sceneId)?.imagePath;

      if (imagePath) {
        const image = new Image();
        image.src = imagePath;
      }
    });
  }, [currentScene, presentation.scenes, scenesById]);

  const handleStart = () => {
    setSceneTransition("forward");
    setSceneEntered(false);
    setHasStarted(true);
  };

  const handleSceneChange = (
    sceneId: SceneId,
    transition: SceneTransition = "forward"
  ) => {
    setSceneTransition(transition);
    setSceneEntered(false);
    setCurrentSceneId(sceneId);
    setSelectedContext(null);
    setReservationIntentStarted(false);
  };

  const handleContextSelect = (context: SelectableContext) => {
    setSelectedContext({
      ...context,
      sceneTitle: currentScene.title
    });
    setReservationIntentStarted(false);
  };

  const handleContextReset = () => {
    setSelectedContext(null);
    setReservationIntentStarted(false);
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
          <SceneMedia
            imagePath={initialScene.imagePath}
            imagePosition={initialScene.imagePosition}
            imageFit={initialScene.imageFit}
            imageScale={initialScene.imageScale}
            sceneId={presentation.initialSceneId}
            sceneEntered={sceneEntered}
            transition={sceneTransition}
            key={initialScene.imagePath ?? "missing-hero"}
            title={presentation.headline}
          />

          <div className={styles.heroOverlay}>
            <p className={styles.venueName}>{presentation.venueName}</p>
            <h1 id="venue-hero-title">{presentation.headline}</h1>
            <p className={styles.heroText}>{presentation.supportingText}</p>
            <button
              className={styles.primaryButton}
              type="button"
              onClick={handleStart}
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
          <SceneMedia
            imagePath={currentScene.imagePath}
            imageFit={currentScene.imageFit}
            imagePosition={currentScene.imagePosition}
            imageScale={currentScene.imageScale}
            sceneId={currentScene.id}
            sceneEntered={sceneEntered}
            transition={sceneTransition}
            key={currentScene.imagePath ?? currentScene.id}
            title={currentScene.title}
          />

          <div className={styles.sceneHeader}>
            <p className={styles.venueName}>{presentation.venueName}</p>
            <h1 id="current-scene-title">{currentScene.title}</h1>
            <p>{currentScene.description}</p>
          </div>

          <div className={styles.hotspotLayer} aria-label="Навігація простором">
            {spatialNavigationPoints.map((point) => (
              <button
                className={`${styles.hotspotButton} ${styles[point.placement]}`}
                key={`${currentScene.id}-${point.targetSceneId}`}
                aria-disabled={point.disabled}
                disabled={point.disabled}
                type="button"
                title={point.disabled ? point.disabledHint : undefined}
                onClick={() => {
                  if (!point.disabled) {
                    handleSceneChange(point.targetSceneId, point.transition);
                  }
                }}
              >
                {point.label}
                {point.disabledHint ? <small>{point.disabledHint}</small> : null}
              </button>
            ))}
          </div>

          {(routeActionPoints.length > 0 || routeSelectContexts.length > 0) &&
          !selectedContextBelongsToCurrentScene ? (
            <div className={styles.routeActionPanel} aria-label="Дії маршруту">
              {routeActionPoints.map((point) => (
                <button
                  className={`${styles.routeActionButton} ${
                    point.transition === "inspect" ? styles.inspectAction : ""
                  } ${
                    point.transition === "forward" ? styles.forwardAction : ""
                  }`}
                  key={`${currentScene.id}-${point.targetSceneId}`}
                  aria-disabled={point.disabled}
                  disabled={point.disabled}
                  type="button"
                  title={point.disabled ? point.disabledHint : undefined}
                  onClick={() => {
                    if (!point.disabled) {
                      handleSceneChange(point.targetSceneId, point.transition);
                    }
                  }}
                >
                  {point.label}
                  {point.disabledHint ? <small>{point.disabledHint}</small> : null}
                </button>
              ))}
              {routeSelectContexts.map((context) => {
                const isSelected = selectedContext?.id === context.id;

                return (
                  <button
                    className={`${styles.routeActionButton} ${
                      context.tableNumber ? styles.tableSelectAction : ""
                    }`}
                    key={context.id}
                    type="button"
                    aria-pressed={isSelected ? "true" : undefined}
                    onClick={() => handleContextSelect(context)}
                  >
                    {context.label}
                  </button>
                );
              })}
            </div>
          ) : null}

          {currentScene.selectableContexts.length > 0 && !usesActionPanel ? (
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
              <div className={styles.selectionCopy}>
                <strong>
                  {reservationIntentStarted
                    ? "Намір бронювання збережено"
                    : selectedContext.tableNumber
                      ? `Ви обрали столик ${selectedContext.tableNumber}`
                      : `Ви обрали: ${selectedContext.label}`}
                </strong>
                <span>
                  {reservationIntentStarted
                    ? "Наступним кроком буде коротка форма бронювання для цього місця."
                    : "Можете продовжити бронювання або повернутись і вибрати інший столик."}
                </span>
              </div>
              <div className={styles.selectionActions}>
                <button
                  className={styles.selectionPrimaryButton}
                  type="button"
                  onClick={() => setReservationIntentStarted(true)}
                >
                  Продовжити бронювання
                </button>
                <button
                  className={styles.selectionSecondaryButton}
                  type="button"
                  onClick={handleContextReset}
                >
                  Обрати інший столик
                </button>
              </div>
            </aside>
          ) : null}
        </section>
      )}
    </main>
  );
}

type SceneMediaProps = {
  imagePath?: string;
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  imageScale?: number;
  sceneId: SceneId;
  sceneEntered: boolean;
  title: string;
  transition: SceneTransition;
};

function SceneMedia({
  imagePath,
  imageFit,
  imagePosition,
  imageScale,
  sceneId,
  sceneEntered,
  title,
  transition
}: SceneMediaProps) {
  const [failedImagePath, setFailedImagePath] = useState<string | null>(null);

  useEffect(() => {
    setFailedImagePath(null);
  }, [imagePath, sceneId]);

  if (!imagePath) {
    return (
      <div className={styles.sceneMedia}>
        <div className={styles.missingImageFallback}>
          <span>Очікується фото: шлях ще не задано</span>
        </div>
      </div>
    );
  }

  const showFallback = failedImagePath === imagePath;
  const imageFitMode = imageFit ?? "contain";
  const transitionClass = {
    back: styles.sceneTransitionBack,
    forward: styles.sceneTransitionForward,
    inspect: styles.sceneTransitionInspect,
    switch: styles.sceneTransitionSwitch
  }[transition];

  return (
    <div
      className={`${styles.sceneMedia} ${
        imageFitMode === "contain" ? styles.sceneMediaContain : ""
      } ${imageFitMode === "cover" ? styles.sceneMediaCover : ""} ${
        sceneEntered ? styles.sceneMediaEntered : ""
      } ${transitionClass}`}
    >
      <div className={styles.sceneMediaFrame}>
        {!showFallback ? (
          // eslint-disable-next-line @next/next/no-img-element -- Real venue photos may be absent during MVP setup, so this path needs simple onError fallback handling.
          <img
            alt={title}
            className={`${styles.scenePhoto} ${
              imageFitMode === "contain"
                ? styles.scenePhotoContain
                : styles.scenePhotoCover
            }`}
            key={imagePath}
            src={imagePath}
            style={{
              objectPosition: imagePosition ?? "center center",
              transform: imageScale ? `scale(${imageScale})` : undefined
            }}
            onError={() => setFailedImagePath(imagePath)}
          />
        ) : null}

        {showFallback ? (
          <div className={styles.missingImageFallback}>
            <span>Очікується фото: {imagePath}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
