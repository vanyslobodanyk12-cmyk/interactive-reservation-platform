import type { VenuePresentation } from "../domain/venue-presentation";

export const mockVenuePresentation: VenuePresentation = {
  venueName: "Ресторан Ліхтар",
  headline: "Відчуйте заклад до першого візиту",
  supportingText:
    "Ознайомтесь із простором, оберіть місце, яке підходить саме для вашого вечора, і бронюйте з упевненістю.",
  primaryCta: "Почати прогулянку",
  initialSceneId: "entrance",
  scenes: [
    {
      id: "entrance",
      title: "Вхід",
      description:
        "Ви стоїте перед входом: тепле світло зсередини, спокійний ритм вечора і перше відчуття місця.",
      atmosphere:
        "Підходить для першого враження: тут легко зрозуміти, чи хочеться зайти далі або одразу звернути до тераси.",
      visualTone: "entrance",
      navigationPoints: [
        { label: "Увійти", targetSceneId: "main-hall" },
        { label: "На терасу", targetSceneId: "terrace" }
      ],
      selectableContexts: []
    },
    {
      id: "main-hall",
      title: "Головний зал",
      description:
        "Усередині простір стає живішим: м'яке світло, відкрита посадка і кілька зон з різним настроєм.",
      atmosphere:
        "Головний зал підійде для вечері, де хочеться бути в центрі атмосфери, але без зайвого поспіху.",
      visualTone: "hall",
      navigationPoints: [
        { label: "Назад до входу", targetSceneId: "entrance" },
        { label: "На терасу", targetSceneId: "terrace" }
      ],
      selectableContexts: [
        {
          id: "window-table",
          label: "Столик біля вікна",
          description:
            "Більше світла, вид на вулицю і відчуття приватності без відриву від залу."
        },
        {
          id: "quiet-corner",
          label: "Тихий куток",
          description:
            "Спокійніший настрій для розмови, побачення або вечора без шуму."
        }
      ]
    },
    {
      id: "terrace",
      title: "Тераса",
      description:
        "Тераса відкриває вечір назовні: повітря, м'яке світло і простір для повільної розмови.",
      atmosphere:
        "Це вибір для гостей, які хочуть більше простору, легкості і відчуття міста поруч.",
      visualTone: "terrace",
      navigationPoints: [
        { label: "До головного залу", targetSceneId: "main-hall" },
        { label: "Назад до входу", targetSceneId: "entrance" }
      ],
      selectableContexts: [
        {
          id: "terrace",
          label: "Тераса",
          description:
            "Вечір на відкритому повітрі з м'яким світлом і відчуттям простору."
        }
      ]
    }
  ]
};
