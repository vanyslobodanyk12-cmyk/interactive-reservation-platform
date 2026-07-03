import type { VenuePresentation } from "../domain/venue-presentation";

export const mockVenuePresentation: VenuePresentation = {
  venueName: "Ресторан Ліхтар",
  headline: "Відчуйте заклад до першого візиту",
  supportingText: "Зайдіть всередину й оберіть відчуття вечора.",
  primaryCta: "Почати прогулянку",
  initialSceneId: "entrance",
  scenes: [
    {
      id: "entrance",
      title: "Вхід",
      description: "Тепле світло запрошує всередину.",
      atmosphere: "Ви стоїте перед входом.",
      visualTone: "entrance",
      navigationPoints: [
        { label: "Увійти", targetSceneId: "main-hall", placement: "center" },
        { label: "Тераса", targetSceneId: "terrace", placement: "right" }
      ],
      selectableContexts: []
    },
    {
      id: "main-hall",
      title: "Головний зал",
      description: "М'яке світло і жива, але спокійна атмосфера.",
      atmosphere: "Вечеря в центрі настрою закладу.",
      visualTone: "hall",
      navigationPoints: [
        {
          label: "Назад до входу",
          targetSceneId: "entrance",
          placement: "bottomLeft"
        },
        { label: "На терасу", targetSceneId: "terrace", placement: "right" }
      ],
      selectableContexts: [
        {
          id: "window-table",
          label: "Столик біля вікна",
          hint: "Світло і трохи приватності.",
          placement: "left"
        },
        {
          id: "quiet-corner",
          label: "Тихий куток",
          hint: "Для розмови без зайвого шуму.",
          placement: "bottom"
        }
      ]
    },
    {
      id: "terrace",
      title: "Тераса",
      description: "Повітря, вечірнє світло і простір.",
      atmosphere: "Місто поруч, вечір спокійний.",
      visualTone: "terrace",
      navigationPoints: [
        { label: "До залу", targetSceneId: "main-hall", placement: "left" },
        {
          label: "Назад до входу",
          targetSceneId: "entrance",
          placement: "bottomLeft"
        }
      ],
      selectableContexts: [
        {
          id: "terrace",
          label: "Тераса",
          hint: "Відкритий вечір і більше простору.",
          placement: "right"
        }
      ]
    }
  ]
};
