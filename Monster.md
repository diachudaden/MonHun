# Monster Component

This document shows how to render the `MonsterItem` component from the MonHun app and explains the data flow.

## Usage

```tsx
import MonsterItem from "./src/Items/MonsterItem";
import { monsters } from "./src/data/Monsters";

function Example() {
  return <MonsterItem monster={monsters[0]} />;
}
```

## Flow overview

1. `src/App.tsx`
   - selects the `Monsters` view.
   - renders `src/Pages/MonstersPage.tsx`.

2. `src/Pages/MonstersPage.tsx`
   - imports `monsters` from `src/data/Monsters.ts`.
   - imports `MonsterItem` from `src/Items/MonsterItem.tsx`.
   - loops through `monsters` with `monsters.map((monster) => <MonsterItem monster={monster} />)`.

3. `src/Items/MonsterItem.tsx`
   - receives a single `monster` prop.
   - renders monster details inside a card.
   - uses `monster.image`, `monster.name`, `monster.size`, `monster.habitats`, `monster.weaknesses`, `monster.resistances`, `monster.type`, `monster.element`, and `monster.threat_level`.

## Render flow example

`App` → `MonstersPage` → `MonsterItem`

- `App` decides which page to show.
- `MonstersPage` provides the data and makes one `MonsterItem` for each monster.
- `MonsterItem` renders the card for the monster passed in.

## Notes

- `MonsterItem` expects a `monster` prop of type `Monster`.
- The sample above renders the first monster from `src/data/Monsters.ts`.
- In the app, `src/Pages/MonstersPage.tsx` already renders the list of monsters using `MonsterItem`.
