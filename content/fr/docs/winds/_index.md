---
description: "Distinguez vent réel, vent vitesse et vent apparent à l’aide de schémas adaptés à la navigation en dériveur."
seoTitle: "Vent réel, vent vitesse et vent apparent en voile"
subtitle: "À bord, la girouette tourne quand le dériveur accélère. Construisez le vent apparent à l’aide de flèches pour voir ce qui change avec la vitesse et le courant."
title: "💨 Les vents"
weight: 1
navigation:
  - "/"
  - "/docs/winds/changing_speed_with_fixed_real_wind_speed"
---
Le vent *météorologique* n’est pas le vent que l’on a lorsque notre dériveur avance.
Le vent que l’on touche, appelé vent apparent, sera fonction de la vitesse du bateau, du courant et du vent météorologie.

Pour représenter le vent , on utilise un outil mathématique: le vecteur.

Très rapidement, voici quelques-unes de ses caractéristiques qui vont nous servir.

## Le vecteur

{{< columns >}}
{{< figure caption="Vecteurs" src="images/vectors.png" alt="Direction et intensité du vent représentées par des flèches" >}}
<--->

- La longueur du vecteur est proportionnelle à la force du vent
- La flèche et la direction du vecteur renseignent sur la direction du vent
- On peut additionner (ou soustraire) deux vecteurs: pour cela, on translate le deuxième vecteur qu’on va positionner à l’extrémité du premier. La somme des deux est le vecteur partant du début du premier et se finissant à la fin du second.

{{< /columns >}}

## Définitions

### Nature du vent

{{< tabs "définitions-nature" >}}
{{< tab "Vent réel" >}}
Vent ressentit lorsqu’on est totalement immobile : sans courant. C’est le vent météorologique de surface.

Il est noté **vr**.
{{< /tab >}}
{{< tab "Vent courant" >}}
Le déplacement des masses d’eau (marées,courant, ...) est représenté par un vent opposé à la vitesse de déplacement de la masse d’eau.

Il est noté **vc**.
{{< /tab >}}
{{< tab "Vent surface" >}}
Somme (vectorielle) du vent réel et du vent courant. C’est le vent que l’on perçoit lorsqu’on est arrête ́sur l’eau.

Il est noté **vs**.
{{< /tab >}}
{{< tab "Vent vitesse" >}}
Dû au déplacement d’un mobile, il crée un vent «vitesse» qui est égale à sa vitesse de même direction et de sens opposé à son déplacement.

Il est noté **vv**.
{{< /tab >}}
{{< tab "Vent apparent" >}}
Vent que l’on sent au visage sur un bateau en mouvement. Il est la somme du vent vitesse et du vent surface.

Il est noté **va**.
{{< /tab >}}
{{< /tabs >}}

### Comportement du vent

{{< tabs "définitions-comportement" >}}
{{< tab "Vent qui adonne" >}}
Changement de sens du vent **favorable** au voilier
{{< /tab >}}
{{< tab "Vent qui refuse" >}}
Changement de sens du vent **défavorable** au voilier
{{< /tab >}}
{{< /tabs >}}

Que change [une risée]({{< relref "/docs/winds/gust_of_wind" >}}) pour le [réglage des voiles]({{< relref "/docs/settings/dynamics" >}}) ?
