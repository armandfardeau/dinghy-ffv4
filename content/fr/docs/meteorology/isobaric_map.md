---
subtitle: "Avant de partir, situez votre plan d’eau sur la carte. La courbure et l’espacement des isobares vous aideront à estimer la direction et la force du vent."
seoTitle: "Comment lire une carte isobarique en navigation ?"
description: "Identifiez les isobares, le gradient de pression et les fronts sur une carte de surface grâce à un exemple annoté."
title: "La carte isobarique"
weight: 7
display_reading_time: true
display_share_buttons: true
navigation:
  - "/docs/meteorology/weather_associated_with_a_perturbation"
  - "/docs/meteorology"
  - "/docs/meteorology/local_weather"
---
Sur une carte de surface, une **isobare** relie les points de même pression. Commencez par lire les valeurs, puis comparez l’écartement des lignes et repérez les [fronts]({{< relref "/docs/meteorology/frontology" >}}).

## Lire la carte de surface

La carte isobarique représente la situation barométrique actuelle ou prévue avec la position des fronts. Il existe plusieurs types de cartes : la carte de surface (qui représente la pression au niveau de la mer) et les cartes d’altitudes (représentant l’altitude géopotentielle à une pression donnée), cependant les cartes d’altitude sont plus complexes à interpréter. Une carte isobarique de surface peut être pointée, c'est-à-dire avec des relevés de vent et pression.

{{< figure caption="carte isobarique" src="../images/carte-isobarique.png" >}}

1. Isobare. Il indique une pression de 1020 hPa.
2. Gradient de pression. L’espace entre deux Isobares.
3. Front chaud.
4. Front froid.
5. Front occlus.
6. Anticyclone. Symbole H, pression supérieure à 1013 hPa (ici 1019hPa).
7. Dépression. Symbole L, pression inférieure à 1013 hPa (ici 1012hPa).
8. Marais barométrique.
9. Thalweg. La dépression s’immisce entre les 2 anticyclones.
10. Col barométrique. Zone calme située entre 2 dépressions et 2 anticyclones.
11. Abaque. Permet de déterminer la vitesse du vent dans une zone.

Faire attention à l’heure de validité de la carte et à son type (analyse ou prévision).
Grâce au schéma type d’une perturbation, on peut imaginer le temps qu’il fait ou qu’il fera.
</br>

{{< hint danger >}}
Attention: la réalité est souvent bien plus complexe
{{< /hint >}}

## Déterminer la vitesse du vent

{{< figure caption="carte-isobarique" src="../images/force-du-vent.png" >}}

1. Commençons par récupérer une carte météo avec les pressions. Par exemple sur [metoffice](https://www.metoffice.gov.uk/weather/maps-and-charts/surface-pressure).
2. Choisir une zone pour laquelle vous souhaitez estimer le vent. Je vous propose de partir au large de l’Espagne au niveau de l’étoile violette en 1 sur le schéma.
3. Relever le degré de latitude de la zone concernée. Il est indiqué sur les parallèles. Regardez en 2 sur le schéma, nous sommes entre le 40°N et le 50°N. Disons au 45°N.
4. Mesurer (avec un compas par exemple) l’écart entre 2 isobares de votre zone, vous obtenez le gradient de pression. C’est la flèche bleue en 3 sur le schéma.
5. Reporter cet écart dans l’abaque (en haut à gauche, en 4 sur le schéma) au niveau du bon degré de latitude (45°N).
6. Lire sur la droite de l’écart, la valeur du vent en suivant la courbe. Les données sont en  kt = noeud. Nous sommes donc environ à 14 noeuds de vent.

## Déterminer la direction du vent

{{< figure caption="carte isobarique" src="../images/direction-du-vent.png" >}}

1. On commence par tracer la tangente au niveau d’un isobare. Regardez en 1 sur le schéma la droite bleue.
2. Ensuite on trace la direction du vent : à 20° de la tangente du côté des basses pressions (donc vers le côté de l’isobare à 1008 hPa). Regardez la droite rouge en 2 sur le schéma.

{{< hint info >}}
Attention c’est 20° au-dessus de la mer, et 40° au-dessus de la terre.
{{< /hint >}}

{{< hint_with_class question warning >}}
**Placez les termes correspondant pour A à E et donnez la vitesse et la direction du vent en 1 et en 2. De quel type de carte s'agit t'il?**

Front chaud - Front froid - Front occlus - Anticyclone - Dépression

{{< figure caption="carte isobarique" src="../images/isobaric-map.gif" >}}

{{< details title="Réponse">}}
**A**. Dépression - **B**. Anticyclone - **C**. Front froid - **D**. Front occlus - **E**. Front chaud / 1. vitesse: Environ 40 kts - direction: Ouest / 2. vitesse: Environ 10 Kts - direction: Nord-Ouest / Il s'agit d'une carte d'analyse.
{{< /details>}}

{{< /hint_with_class >}}
