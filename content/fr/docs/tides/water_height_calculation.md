---
description: "Estimez la hauteur d’eau à marée montante et descendante, puis calculez une heure limite de passage à partir d’un exemple."
seoTitle: "Comment calculer la hauteur d’eau à une heure donnée ?"
subtitle: "Jusqu’à quelle heure pourrez-vous franchir un seuil au retour ? Partez des hauteurs de pleine et de basse mer pour estimer l’eau disponible à l’heure voulue."
title: "Calcul de la hauteur d'eau"
weight: 2
navigation:
  - "/docs/tides"
---
## Lire les données avant de calculer

Choisissez les prédictions du lieu et du jour. Vérifiez le fuseau horaire, les éventuelles corrections de port secondaire et le zéro commun à la carte et aux prédictions. Entourez les deux extrêmes qui encadrent le passage. De basse mer (BM) à pleine mer (PM), on ajoute la montée à la hauteur initiale. De PM à BM, on retranche la baisse.

{{< figure caption="Modèle simplifié de la marée" src="../images/tide-sinusoidale.png" >}}

La règle des douzièmes donne une **estimation** si la courbe locale est proche d’une sinusoïde. Utilisez la courbe locale pour décider d’un passage délicat. Une heure-marée vaut un sixième de la durée entre les deux extrêmes. Le marnage est la différence entre hauteur de pleine mer et hauteur de basse mer.

## Tracer la montée

De 6 h 06 (BM, 3,10 m) à 12 h 12 (PM, 6,40 m), chaque heure-marée dure 61 minutes. Un douzième du marnage vaut 3,30 / 12 = 0,275 m. Conservez les décimales jusqu’au résultat.

{{< figure caption="Construction sur papier gradué" src="../images/tide-calculation.png" >}}

| Heure | 6 h 06 | 7 h 07 | 8 h 08 | 9 h 09 | 10 h 10 | 11 h 11 | 12 h 12 |
|---|---|---|---|---|---|---|---|
| Hausse sur l’intervalle | — | 1/12 | 2/12 | 3/12 | 3/12 | 2/12 | 1/12 |
| Hauteur (m) | 3,10 | 3,38 | 3,93 | 4,75 | 5,58 | 6,13 | 6,40 |

## Calculer la baisse et l’heure limite

**PM à 10 h 38, 5,55 m. BM à 17 h 09, 2,50 m.** Une heure-marée dure 391 / 6 ≈ 65,17 min. Le marnage vaut 3,05 m.

1. À 12 h 12, 94 minutes se sont écoulées, soit 1,442 heure-marée. La baisse représente 1 + 2 × 0,442 ≈ 1,885 douzième avec les valeurs non arrondies.
2. On obtient 5,55 − 1,885 × 3,05 / 12 ≈ **5,07 m**. La hauteur doit diminuer.
3. Quand atteint-on 3 m ? Il reste alors 0,50 m à perdre avant la BM, soit 0,50 × 12 / 3,05 ≈ 1,967 douzième. En remontant depuis la BM, compter une heure-marée entière puis 0,967 / 2 de la précédente. Cela donne environ 97 minutes avant 17 h 09, donc **15 h 32**.

Et si la BM était à 10 h 38 et la PM à 17 h 09, avec les mêmes hauteurs respectives ?

{{< details title="Réponse" >}}
On part de 2,50 m et on ajoute 0,48 m. À 12 h 12, on obtient **2,98 m**. La hauteur atteint 3 m environ 97 minutes après la BM, vers **12 h 15**.
{{< /details >}}

## Décider si la profondeur suffit

Une pression supérieure à la référence tend à faire baisser le niveau, une dépression à le relever. Le vent peut renforcer ou contrarier cet effet. Consultez les observations et prévisions de surcote ou décote. Évitez de compter deux fois une correction déjà intégrée.

- Profondeur disponible = hauteur de marée corrigée + sonde positive, ou **moins** la hauteur d’un rocher découvrant au-dessus du zéro.
- Profondeur requise = tirant d’eau avec appendices en position + marges pour la mer, les incertitudes et le pied de pilote.

Avec 2,00 m de marée, une décote de 0,20 m et un rocher découvrant de 0,60 m, il reste 1,20 m. Pour un tirant d’eau de 0,90 m et une marge choisie de 0,40 m, il faut 1,30 m. **Contournez.** Ces chiffres sont fictifs. Vérifiez aussi la profondeur au retour.

[Prédictions du Shom](https://maree.shom.fr/) · [Surcotes et décotes](https://www.refmar.shom.fr/faq)
