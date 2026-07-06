import type {
  NavigationPoint,
  SceneId,
  SelectableContext,
  VenuePresentation,
  VenueScene
} from "../domain/venue-presentation";

const tableSelectContext = (tableNumber: number): SelectableContext => ({
  id: `table-${tableNumber}-selection`,
  label: `Обрати цей столик`,
  hint: `Столик №${tableNumber}`,
  placement: "bottom",
  tableNumber
});

const tableView = (
  tableNumber: number,
  angle: "a" | "b",
  imagePath: string
): VenueScene => {
  const oppositeAngle = angle === "a" ? "b" : "a";

  return {
    id: `table-${tableNumber}-view-${angle}` as SceneId,
    title: `Столик ${tableNumber} — ракурс ${angle.toUpperCase()}`,
    description: "Особистий ракурс з місця гостя перед вибором столика.",
    imagePath,
    visualTone: "terrace",
    tableNumber,
    sceneRole: "table-pov",
    navigationPoints: [
      {
        label: "Інший ракурс",
        targetSceneId: `table-${tableNumber}-view-${oppositeAngle}` as SceneId,
        placement: "right"
      },
      {
        label: "Назад",
        targetSceneId: `table-${tableNumber}-approach` as SceneId,
        placement: "bottomLeft"
      }
    ],
    selectableContexts: [tableSelectContext(tableNumber)]
  };
};

const tableApproach = (
  tableNumber: number,
  imagePath: string,
  previousSceneId: SceneId,
  nextSceneId?: SceneId
): VenueScene => {
  const navigationPoints: NavigationPoint[] = [
    {
      label: `Оглянути столик ${tableNumber}`,
      targetSceneId: `table-${tableNumber}-view-a` as SceneId,
      placement: "center"
    }
  ];

  if (nextSceneId) {
    navigationPoints.push({
      label: "Далі",
      targetSceneId: nextSceneId,
      placement: "right"
    });
  }

  navigationPoints.push({
    label: "Назад",
    targetSceneId: previousSceneId,
    placement: "bottomLeft"
  });

  return {
    id: `table-${tableNumber}-approach` as SceneId,
    title: `Підхід до столика ${tableNumber}`,
    description: "Рухайтесь уздовж тераси та підходьте до кожного столика окремо.",
    imagePath,
    visualTone: "terrace",
    tableNumber,
    sceneRole: "table-approach",
    navigationPoints,
    selectableContexts: []
  };
};

export const mockStumariPresentation: VenuePresentation = {
  venueName: "Stumari",
  headline: "Літня тераса Stumari",
  supportingText: "Пройдіться терасою крок за кроком і оберіть столик після особистого огляду.",
  primaryCta: "Почати прогулянку",
  initialSceneId: "stumari-entrance",
  scenes: [
    {
      id: "stumari-entrance",
      title: "Зовнішній вигляд",
      description: "Майбутнє фото покаже терасу та вхідні двері Stumari.",
      imagePath: "/media/stumari/terrace/01-entrance-terrace.jpg",
      visualTone: "entrance",
      sceneRole: "exterior",
      navigationPoints: [
        { label: "До тераси", targetSceneId: "terrace-entry", placement: "center" },
        {
          label: "Вхід у ресторан",
          targetSceneId: "stumari-entrance",
          placement: "right",
          disabled: true,
          disabledHint: "Інтер'єр буде окремим етапом"
        }
      ],
      selectableContexts: []
    },
    {
      id: "terrace-entry",
      title: "Початок тераси",
      description: "Точка входу в лінійний маршрут уздовж шести столиків.",
      imagePath: "/media/stumari/terrace/02-terrace-entry.jpg",
      visualTone: "terrace",
      sceneRole: "entry",
      navigationPoints: [
        { label: "До столика 1", targetSceneId: "table-1-approach", placement: "center" },
        { label: "Назад", targetSceneId: "stumari-entrance", placement: "bottomLeft" }
      ],
      selectableContexts: []
    },
    tableApproach(
      1,
      "/media/stumari/terrace/03-table-01-approach.jpg",
      "terrace-entry",
      "table-2-approach"
    ),
    tableApproach(
      2,
      "/media/stumari/terrace/04-table-02-approach.jpg",
      "table-1-approach",
      "table-3-approach"
    ),
    tableApproach(
      3,
      "/media/stumari/terrace/05-table-03-approach.jpg",
      "table-2-approach",
      "table-4-approach"
    ),
    tableApproach(
      4,
      "/media/stumari/terrace/06-table-04-approach.jpg",
      "table-3-approach",
      "table-5-approach"
    ),
    tableApproach(
      5,
      "/media/stumari/terrace/07-table-05-approach.jpg",
      "table-4-approach",
      "table-6-approach"
    ),
    tableApproach(
      6,
      "/media/stumari/terrace/08-table-06-approach.jpg",
      "table-5-approach"
    ),
    tableView(1, "a", "/media/stumari/terrace/table-01-view-a.jpg"),
    tableView(1, "b", "/media/stumari/terrace/table-01-view-b.jpg"),
    tableView(2, "a", "/media/stumari/terrace/table-02-view-a.jpg"),
    tableView(2, "b", "/media/stumari/terrace/table-02-view-b.jpg"),
    tableView(3, "a", "/media/stumari/terrace/table-03-view-a.jpg"),
    tableView(3, "b", "/media/stumari/terrace/table-03-view-b.jpg"),
    tableView(4, "a", "/media/stumari/terrace/table-04-view-a.jpg"),
    tableView(4, "b", "/media/stumari/terrace/table-04-view-b.jpg"),
    tableView(5, "a", "/media/stumari/terrace/table-05-view-a.jpg"),
    tableView(5, "b", "/media/stumari/terrace/table-05-view-b.jpg"),
    tableView(6, "a", "/media/stumari/terrace/table-06-view-a.jpg"),
    tableView(6, "b", "/media/stumari/terrace/table-06-view-b.jpg")
  ]
};
