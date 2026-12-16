# Plán implementace: Omalovánky ve VR

## 1. Cíl
Hráč si vybere světovou lokaci, která slouží jako pozadí, a na samostatném plátně vybarví obrázek podle předlohy. Po správném dokončení obrázku postoupí na další úroveň.

## 2. Scéna
- Za plátnem budou tři stylizovaná pozadí: Paříž, Egypt a tropický ostrov, přibližně 2–5 m od hráče.
- Před hráčem bude stojan s plátnem na pozici přibližně `0 0.8 -0.5`, předloha vedle obrázku a paleta u spodního okraje.
- Tři samostatné 2D omalovánky: loď, strom a motýl; každá bude mít několik barevných oblastí.
- Použijí se jednoduché primitivní tvary, přirozené barvy lokací a kontrastní barvy palety; bez textur a stínů.

## 3. Interakce
- Hráč zamíří rukou a štípne na volbu lokace; změní se pouze pozadí.
- Dotkne se barvy v paletě a pak prstem vybarví odpovídající oblast obrázku.
- Po vybarvení všech oblastí správnými barvami namíří na tlačítko „Další“ a štípne; zobrazí se nový obrázek.

## 4. Komponenty
- `vyber-lokace`: Přepne viditelné pozadí podle zvolené lokace.
- `paleta-barva`: Nastaví barvu, kterou hráč právě používá.
- `oblast-omalovanky`: Obarví svou oblast dotykem zvolenou barvou a zaznamená její stav.
- `omalovanka`: Ověří správné vybarvení všech oblastí a řídí postup mezi úrovněmi.

## 5. Kroky implementace
1. Přidat tři lokace jako pozadí a klikatelné volby jejich názvů.
2. Přidat stojan, plátno, předlohu, paletu a tlačítko pro další úroveň.
3. Vytvořit tři jednoduché 2D obrázky rozdělené na dotykové oblasti.
4. Implementovat výběr barvy a obarvení oblasti prstem.
5. Ověřit shodu s předlohou a po dokončení přepnout na další obrázek.

## 6. Předpoklady
- Každá oblast má jednu očekávanou barvu; oblasti lze vybarvovat v libovolném pořadí.
- Lokace jsou samostatná pozadí a výběr lokace nemění omalovánku.
- „Reálné lokace“ budou zobrazeny zjednodušenými siluetami z primitiv.
- Obrázky budou ploché 2D motivy; plátno a stojan mohou mít jednoduchý prostorový rám.

## 7. Mimo rozsah
- Volné kreslení čar, míchání barev, guma, ukládání postupu, skóre a časomíra.
- Fotorealistické prostředí, vlastní 3D modely a další herní režimy.
