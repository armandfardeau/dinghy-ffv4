---
description: "Identifiez les forces qui agissent sur le dériveur et décomposez leurs effets sur sa vitesse et sa dérive."
subtitle: "Une partie de la poussée sur la voile entraîne le bateau sur le côté. Décomposez les forces sur la voile, la dérive et la coque pour expliquer la trajectoire du dériveur."
title: "Les forces"
weight: 2
display_reading_time: true
display_share_buttons: true
navigation:
  - "/docs/dinghy_mecanic/flows"
  - "/docs/dinghy_mecanic"
  - "/docs/dinghy_mecanic/balance"
---
## Force aérodynamique / force vélique

### Composante de la force vélique
La force aérodynamique ou force vélique est la somme d’une infinité de «petites forces» élémentaires.
{{< figure caption="Force aéro" src="../images/force_aero.png" >}}
La force résultante s’applique au maximum du creux et est quasiment perpendiculaire à la corde (sauf pour les angles d’incidence inférieure à 25°).

### Rendement de la voile
{{< columns >}}
{{< figure caption="Polaire vélique" src="../images/polaire_velique.png" >}}
<--->
Les angles qui parcourent la courbe sont ceux du vent apparent par rapport à la route du voilier.
{{< /columns >}}

Le {{< katex >}}Cz{{< /katex >}} est le coefficient de portance alors que le {{< katex >}}Cx{{< /katex >}} est le coefficient de traînée.
Ces nombres sans dimension représentent les valeurs de la portance et de la traînée (pour une même vitesse).

Le rendement aérodynamique maximal d’une voile est obtenue pour la finesse maximale qui est la maximisation du rapport {{< katex >}}Cz/Cx{{< /katex >}}. Attention, rendement max ne veut pas dire vitesse maximale.

De plus, cette courbe n’est qu’aérodynamique et ne montre pas le besoin de puissance pour vaincre la traînée de la coque dans l’eau.

Son intérêt est de nous montrer la plage d’utilisation du vent apparent:

- au-dessus de 45° d’incidence, nous somme en régime tourbillonnaire.
- A 20°, commence à apparaitre un décollement (du coté bord de fuite) qui ne ferra qu’augmenter (vers le bord d’attaque).

## Force hydrodynamique

L’eau est un fluide donc tout ce que nous avons énoncé auparavant reste valable. Il ya donc,comme pour la voile, une force hydrodynamique. On la décompose habituellement en force antidérive et en traînée.
Le safran, de dimension importante, est aussi un élément antidérive.
{{< columns >}}
{{< figure caption="Force hydro vue de dessus" src="../images/force_hydro_dessus.svg" >}}
<--->
{{< figure caption="Force hydro vue de derrière" src="../images/force_hydro_derriere.svg" >}}
{{< /columns >}}

## Poids et poussée d’Archimède
Le poids est la masse du bateau et de ses équipiers soumis à la gravité terrestre.

{{< columns >}}
{{< figure caption="Action de la gravité" src="../images/gravite.svg" >}}
<--->
{{< figure caption="Poussée d'archimède" src="../images/archimede.svg" >}}
{{< /columns >}}

- Le poids est vertical et s’applique au centre de gravité ({{< katex >}}CG{{< /katex >}}) du système: bateau + équipage.
- La poussée d’Archimède s’applique au centre de carène ({{< katex >}}CC{{< /katex >}}): centre de gravité des parties immergées.
