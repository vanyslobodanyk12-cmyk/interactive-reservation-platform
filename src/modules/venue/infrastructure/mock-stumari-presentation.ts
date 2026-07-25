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
    title:
      angle === "a"
        ? `Вид зі столика ${tableNumber}`
        : `Інший вид столика ${tableNumber}`,
    description: "Подивіться, як виглядає місце очима гостя.",
    imagePath,
    imageFit: "contain",
    visualTone: "terrace",
    actionLayout: "actionPanel",
    tableNumber,
    sceneRole: "table-pov",
    navigationPoints: [
      {
        label: angle === "a" ? "Інший вид" : "Перший вид",
        targetSceneId: `table-${tableNumber}-view-${oppositeAngle}` as SceneId,
        placement: "right",
        transition: "switch"
      },
      {
        label: "Назад",
        targetSceneId: `table-${tableNumber}-approach` as SceneId,
        placement: "bottomLeft",
        transition: "back"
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
      label: "Оглянути столик",
      targetSceneId: `table-${tableNumber}-view-a` as SceneId,
      placement: nextSceneId ? "right" : "center",
      transition: "inspect"
    }
  ];

  if (nextSceneId) {
    navigationPoints.push({
      label: "Далі",
      targetSceneId: nextSceneId,
      placement: "center",
      transition: "forward"
    });
  }

  navigationPoints.push({
    label: "Назад",
    targetSceneId: previousSceneId,
    placement: "bottomLeft",
    transition: "back"
  });

  return {
    id: `table-${tableNumber}-approach` as SceneId,
    title: `Столик ${tableNumber}`,
    description: nextSceneId
      ? "Можете оглянути цей столик або пройти далі терасою."
      : "Останній столик на цьому маршруті терасою.",
    imagePath,
    visualTone: "terrace",
    actionLayout: "actionPanel",
    tableNumber,
    sceneRole: "table-approach",
    navigationPoints,
    selectableContexts: []
  };
};

const tableTransition = (
  fromTableNumber: number,
  toTableNumber: number,
  imagePath: string
): VenueScene => ({
  id: `table-${fromTableNumber}-to-table-${toTableNumber}-transition` as SceneId,
  title: "Наступна зона тераси",
  description: `Пройдіть далі до столика ${toTableNumber}.`,
  imagePath,
  visualTone: "terrace",
  actionLayout: "actionPanel",
  sceneRole: "table-transition",
  navigationPoints: [
    {
      label: "Далі",
      targetSceneId: `table-${toTableNumber}-approach` as SceneId,
      placement: "center",
      transition: "forward"
    },
    {
      label: "Назад",
      targetSceneId: `table-${fromTableNumber}-approach` as SceneId,
      placement: "bottomLeft",
      transition: "back"
    }
  ],
  selectableContexts: []
});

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
      description: "Почніть прогулянку з входу до літньої тераси.",
      imagePath: "/media/stumari/terrace/01-entrance-terrace.jpeg",
      visualTone: "entrance",
      actionLayout: "actionPanel",
      sceneRole: "exterior",
      navigationPoints: [
        {
          label: "Увійти на терасу",
          targetSceneId: "terrace-entry",
          placement: "center",
          transition: "forward"
        }
      ],
      selectableContexts: []
    },
    {
      id: "terrace-entry",
      title: "Початок тераси",
      description: "Рухайтесь терасою крок за кроком і обирайте столик без поспіху.",
      imagePath: "/media/stumari/terrace/02-terrace-entry.jpeg",
      visualTone: "terrace",
      actionLayout: "actionPanel",
      sceneRole: "entry",
      navigationPoints: [
        {
          label: "Далі",
          targetSceneId: "table-1-approach",
          placement: "center",
          transition: "forward"
        },
        {
          label: "Назад",
          targetSceneId: "stumari-entrance",
          placement: "bottomLeft",
          transition: "back"
        }
      ],
      selectableContexts: []
    },
    tableApproach(
      1,
      "/media/stumari/terrace/03-table-01-approach.jpeg",
      "terrace-entry",
      "table-1-to-table-2-transition"
    ),
    tableTransition(
      1,
      2,
      "/media/stumari/terrace/04-table-01-to-table-02-transition.jpeg"
    ),
    tableApproach(
      2,
      "/media/stumari/terrace/05-table-02-approach.jpeg",
      "table-1-to-table-2-transition",
      "table-2-to-table-3-transition"
    ),
    tableTransition(
      2,
      3,
      "/media/stumari/terrace/06-table-02-to-table-03-transition.jpeg"
    ),
    tableApproach(
      3,
      "/media/stumari/terrace/07-table-03-approach.jpeg",
      "table-2-to-table-3-transition",
      "table-3-to-table-4-transition"
    ),
    tableTransition(
      3,
      4,
      "/media/stumari/terrace/08-table-03-to-table-04-transition.jpeg"
    ),
    tableApproach(
      4,
      "/media/stumari/terrace/09-table-04-approach.jpeg",
      "table-3-to-table-4-transition",
      "table-4-to-table-5-transition"
    ),
    tableTransition(
      4,
      5,
      "/media/stumari/terrace/10-table-04-to-table-05-transition.jpeg"
    ),
    tableApproach(
      5,
      "/media/stumari/terrace/11-table-05-approach.jpeg",
      "table-4-to-table-5-transition",
      "table-5-to-table-6-transition"
    ),
    tableTransition(
      5,
      6,
      "/media/stumari/terrace/12-table-05-to-table-06-transition.jpeg"
    ),
    tableApproach(
      6,
      "/media/stumari/terrace/13-table-06-approach.jpeg",
      "table-5-to-table-6-transition"
    ),
    tableView(1, "a", "/media/stumari/terrace/table-01-view-a.jpeg"),
    tableView(1, "b", "/media/stumari/terrace/table-01-view-b.jpeg"),
    tableView(2, "a", "/media/stumari/terrace/table-02-view-a.jpeg"),
    tableView(2, "b", "/media/stumari/terrace/table-02-view-b.jpeg"),
    tableView(3, "a", "/media/stumari/terrace/table-03-view-a.jpeg"),
    tableView(3, "b", "/media/stumari/terrace/table-03-view-b.jpeg"),
    tableView(4, "a", "/media/stumari/terrace/table-04-view-a.jpeg"),
    tableView(4, "b", "/media/stumari/terrace/table-04-view-b.jpeg"),
    tableView(5, "a", "/media/stumari/terrace/table-05-view-a.jpeg"),
    tableView(5, "b", "/media/stumari/terrace/table-05-view-b.jpeg"),
    tableView(6, "a", "/media/stumari/terrace/table-06-view-a.jpeg"),
    tableView(6, "b", "/media/stumari/terrace/table-06-view-b.jpeg")
  ]
};
