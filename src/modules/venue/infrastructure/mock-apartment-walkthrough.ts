import type { ApartmentWalkthrough } from "../domain/apartment-walkthrough";

export const mockApartmentWalkthrough: ApartmentWalkthrough = {
  title: "Apartment Demo",
  headline: "Пройдіться квартирою",
  supportingText: "Станьте в точку простору й оберіть, куди рухатись далі.",
  primaryCta: "Почати огляд",
  initialSceneId: "entrance-door",
  scenes: [
    {
      id: "entrance-door",
      title: "Вхідні двері",
      imagePath: "/media/apartment-demo/photos/01-entrance-door.png",
      hotspots: [{ label: "Увійти", targetSceneId: "entry-hall", placement: "center" }]
    },
    {
      id: "entry-hall",
      title: "Передпокій",
      imagePath: "/media/apartment-demo/photos/02-entry-hall.png",
      hotspots: [
        { label: "Пральня", targetSceneId: "laundry", placement: "left" },
        { label: "Гардеробна", targetSceneId: "wardrobe", placement: "right" },
        { label: "До коридору", targetSceneId: "corridor-main", placement: "forward" },
        { label: "Назад до входу", targetSceneId: "entrance-door", placement: "back" }
      ]
    },
    {
      id: "laundry",
      title: "Пральня",
      imagePath: "/media/apartment-demo/photos/03-laundry.png",
      hotspots: [{ label: "Назад", targetSceneId: "entry-hall", placement: "back" }]
    },
    {
      id: "wardrobe",
      title: "Гардеробна",
      imagePath: "/media/apartment-demo/photos/04-wardrobe.png",
      hotspots: [{ label: "Назад", targetSceneId: "entry-hall", placement: "back" }]
    },
    {
      id: "corridor-main",
      title: "Коридор",
      imagePath: "/media/apartment-demo/photos/05-corridor-main.png",
      hotspots: [
        { label: "Ванна", targetSceneId: "bathroom", placement: "left" },
        { label: "Кухня", targetSceneId: "kitchen", placement: "forward" },
        { label: "Поворот коридору", targetSceneId: "corridor-turn", placement: "right" },
        { label: "Назад", targetSceneId: "entry-hall", placement: "back" }
      ]
    },
    {
      id: "bathroom",
      title: "Ванна",
      imagePath: "/media/apartment-demo/photos/06-bathroom.png",
      hotspots: [{ label: "Назад", targetSceneId: "corridor-main", placement: "back" }]
    },
    {
      id: "kitchen",
      title: "Кухня",
      imagePath: "/media/apartment-demo/photos/07-kitchen.png",
      hotspots: [{ label: "Назад", targetSceneId: "corridor-main", placement: "back" }]
    },
    {
      id: "corridor-turn",
      title: "Поворот коридору",
      imagePath: "/media/apartment-demo/photos/08-corridor-turn.png",
      hotspots: [
        { label: "Робоча кімната", targetSceneId: "office-main", placement: "left" },
        { label: "Спальня", targetSceneId: "bedroom-main", placement: "forward" },
        { label: "Назад", targetSceneId: "corridor-main", placement: "back" }
      ]
    },
    {
      id: "office-main",
      title: "Робоча кімната",
      imagePath: "/media/apartment-demo/photos/09-office-main.png",
      hotspots: [
        { label: "Диван", targetSceneId: "office-sofa", placement: "right" },
        { label: "Телевізор", targetSceneId: "office-tv", placement: "left" },
        { label: "Балкон", targetSceneId: "office-balcony", placement: "forward" },
        { label: "Назад", targetSceneId: "corridor-turn", placement: "back" }
      ]
    },
    {
      id: "office-sofa",
      title: "Робоча кімната — диван",
      imagePath: "/media/apartment-demo/photos/10-office-sofa.png",
      hotspots: [{ label: "Назад", targetSceneId: "office-main", placement: "back" }]
    },
    {
      id: "office-tv",
      title: "Робоча кімната — телевізор",
      imagePath: "/media/apartment-demo/photos/11-office-tv.png",
      hotspots: [{ label: "Назад", targetSceneId: "office-main", placement: "back" }]
    },
    {
      id: "office-balcony",
      title: "Балкон з робочої кімнати",
      imagePath: "/media/apartment-demo/photos/12-office-balcony.png",
      hotspots: [
        { label: "Подивитися назовні", targetSceneId: "office-balcony-view", placement: "forward" },
        { label: "Назад", targetSceneId: "office-main", placement: "back" }
      ]
    },
    {
      id: "office-balcony-view",
      title: "Вид з балкона",
      imagePath: "/media/apartment-demo/photos/13-office-balcony-view.png",
      hotspots: [{ label: "Назад", targetSceneId: "office-balcony", placement: "back" }]
    },
    {
      id: "bedroom-main",
      title: "Спальня",
      imagePath: "/media/apartment-demo/photos/14-bedroom-main.png",
      hotspots: [
        { label: "Телевізор", targetSceneId: "bedroom-tv", placement: "right" },
        { label: "Ліжко", targetSceneId: "bedroom-bed-view", placement: "left" },
        { label: "Балкон", targetSceneId: "bedroom-balcony", placement: "forward" },
        { label: "Назад", targetSceneId: "corridor-turn", placement: "back" }
      ]
    },
    {
      id: "bedroom-tv",
      title: "Спальня — телевізор",
      imagePath: "/media/apartment-demo/photos/15-bedroom-tv.png",
      hotspots: [{ label: "Назад", targetSceneId: "bedroom-main", placement: "back" }]
    },
    {
      id: "bedroom-bed-view",
      title: "Спальня — ліжко",
      imagePath: "/media/apartment-demo/photos/16-bedroom-bed-view.png",
      hotspots: [
        { label: "Підійти до ліжка", targetSceneId: "bedroom-bed-close", placement: "center" },
        { label: "Назад", targetSceneId: "bedroom-main", placement: "back" }
      ]
    },
    {
      id: "bedroom-bed-close",
      title: "Біля ліжка",
      imagePath: "/media/apartment-demo/photos/17-bedroom-bed-close.png",
      hotspots: [{ label: "Назад", targetSceneId: "bedroom-bed-view", placement: "back" }]
    },
    {
      id: "bedroom-balcony",
      title: "Балкон зі спальні",
      imagePath: "/media/apartment-demo/photos/18-bedroom-balcony.png",
      hotspots: [
        { label: "Подивитися назовні", targetSceneId: "bedroom-balcony-view", placement: "forward" },
        { label: "Назад", targetSceneId: "bedroom-main", placement: "back" }
      ]
    },
    {
      id: "bedroom-balcony-view",
      title: "Вид з балкона спальні",
      imagePath: "/media/apartment-demo/photos/19-bedroom-balcony-view.png",
      hotspots: [{ label: "Назад", targetSceneId: "bedroom-balcony", placement: "back" }]
    }
  ]
};
