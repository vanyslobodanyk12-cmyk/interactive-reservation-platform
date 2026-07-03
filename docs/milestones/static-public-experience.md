# Static Public Experience MVP Slice

## 1. Назва milestone

Static Public Experience MVP Slice

## 2. Статус

Completed and pushed to GitHub.

Релевантні commits:

- `d39b7b1 feat: add scene-based public experience`
- `bd5632a fix: polish static public experience`

## 3. Що реалізовано

Реалізовано перший статичний публічний досвід для відвідувача.

Поточний flow:

- відвідувач відкриває public experience;
- досвід починається зі сцени входу;
- відвідувач рухається простором через spatial hotspots;
- доступна навігація між сценами:
  - Вхід;
  - Головний зал;
  - Тераса;
- відвідувач може обрати meaningful context:
  - Столик біля вікна;
  - Тихий куток;
  - Тераса;
- обраний context показується в компактному overlay;
- reservation залишається placeholder-наступним кроком.

## 4. Затверджений UX-напрям

Затверджений напрям для першого public experience:

- scene-first;
- immersive;
- spatial;
- minimal text;
- no brochure layout;
- no landing-page layout;
- no booking-first interface.

Core principle:

Відвідувач має відчути, що він стоїть всередині або біля закладу, а не читає опис закладу.

Цей досвід не повинен виглядати як ресторанний сайт, маркетингова сторінка, листівка, brochure або booking widget.

## 5. Що було виправлено під час polish

Під час polish і cleanup було:

- прибрано brochure/postcard feeling;
- зроблено сцену головним об'єктом екрана;
- покращено позиціонування hotspots;
- зроблено selected-context panel компактним;
- прибрано unnecessary preview/minimap;
- додано reset selected context при зміні сцени;
- покращено напрям Terrace placeholder, щоб вона відчувалась більш відкритою.

## 6. Архітектурні межі

Поточне ownership:

- `src/modules/venue` owns mock venue and scene data;
- `src/modules/public-experience` owns visitor-facing UI and interaction;
- `src/app/page.tsx` only composes the experience.

Domain data should not be moved into UI components.

`src/app/page.tsx` should remain composition-only and must not become the owner of scene data, navigation logic, or visitor interaction rules.

## 7. Що навмисно НЕ реалізовано

Навмисно не реалізовано:

- real reservation form;
- date/time/party size selection;
- admin dashboard;
- authentication;
- database-backed venue data;
- media upload;
- real photos;
- object storage;
- API endpoints;
- payments;
- analytics.

## 8. Поточні обмеження

Поточні обмеження slice:

- scenes use CSS placeholders, not real venue photos;
- visual realism is limited;
- this is a prototype of the interaction model, not a finished visual design;
- mobile UX still needs manual review later;
- real business validation still requires showing the demo to a restaurant owner/manager.

## 9. Наступний рекомендований крок

Не варто одразу переходити до повного booking flow.

Наступний рекомендований крок:

Prepare a lightweight reservation intent flow that preserves selected context, but only after documenting and reviewing the current public experience.

Детальну implementation design для цього кроку ще не потрібно визначати.
