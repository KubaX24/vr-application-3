# Plán implementace: Omalovánky ve VR

## 1. Cíl
Hráč si vybere jednu z několika zjednodušených světových lokací, které tvoří pozadí scény, a na plátně vybarví samostatný obrázek podle předlohy. Po vybarvení všech částí postoupí na další úroveň s novým obrázkem.

## 2. Scéna
- Před hráčem bude stojan a plátno přibližně na pozici `0 0.8 -0.5`; obrázky budou nezávislé na zvolené lokaci a rozdělené na několik velkých barevných oblastí.
- Předloha bude vedle plátna; barevná paleta bude dostupná u jeho spodního okraje.
- Zvolená lokace (např. Paříž, Egypt nebo tropický ostrov) bude tvořit zjednodušené pozadí; její volby budou ve vzdálenosti 1–3 m a označené názvy.
- Omalovánky budou jednoduché samostatné motivy: horkovzdušný balón, ryba a květina.
- Barvy budou výrazné a snadno rozlišitelné; prvky budou z primitiv bez textur a stínů.

## 3. Interakce
- Hráč zamíří rukou a štípne na volbu lokace; změní se pozadí scény, nikoli obrázek na plátně.
- Hráč se dotkne prstem části plátna, aby ji vybarvil aktuálně zvolenou barvou; dotkne se barvy v paletě, aby ji vybral.
- Po vybarvení všech částí podle předlohy hráč namíří rukou a štípne na tlačítko „Další“; zobrazí se další motiv omalovánky.

## 4. Komponenty
- `omalovanka`: Spravuje oblasti obrázku, výběr barvy a vybarvení dotykem.
- `postup-urovni`: Ověří dokončení obrázku a po stisku tlačítka přepne na další úroveň.
- `vyber-lokace`: Po kliknutí na lokaci změní pouze pozadí scény.

## 5. Kroky implementace
1. Přidat tři klikatelné volby lokací, jejich jednoduchá pozadí a stojan s plátnem, předlohou a paletou.
2. Připravit tři samostatné motivy omalovánek (balón, ryba, květina), každý s několika oblastmi a barevnou předlohou.
3. Implementovat komponentu `omalovanka` pro výběr barvy a vybarvování oblastí dotykem.
4. Implementovat komponentu `vyber-lokace` pro načtení vybrané omalovánky.
5. Implementovat komponentu `postup-urovni` a tlačítko pro přechod po správném vybarvení.

## 6. Předpoklady
- Každý obrázek bude mít jen několik oblastí s předem danou správnou barvou.
- „Podle předlohy“ znamená vybarvit každou oblast její jedinou požadovanou barvou; pořadí není důležité.
- Omalovánka bude dostupná nezávisle na výběru lokace; změna pozadí ji nepřepne ani nevynuluje.
- Lokace budou stylizované primitivy, nikoli fotorealistické scenérie nebo vlastní modely.

## 7. Mimo rozsah
- Volné kreslení čar, míchání barev, guma, ukládání postupu a skóre.
- Procedurální nebo neomezené úrovně, detailní realistické krajiny a hlasové ovládání.
