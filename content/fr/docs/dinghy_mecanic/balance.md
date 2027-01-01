---
subtitle: "Pourquoi faut-il parfois tirer sur la barre pour garder un cap constant ? Examinez comment la position des forces fait tourner ou incliner le bateau."
seoTitle: "Gîte et équilibre du dériveur"
description: "Visualisez les centres de gravité et de carène pour comprendre comment le déplacement de l’équipage modifie l’équilibre du dériveur."
title: "Les équilibres"
weight: 3
display_reading_time: true
display_share_buttons: true
navigation:
  - "/docs/dinghy_mecanic/strengths"
  - "/docs/dinghy_mecanic"
  - "/docs/dinghy_mecanic/direct-indirect-links"
---
Quand le bateau prend de la gîte, il s’incline sur le côté. Comparez les schémas ci-dessous en observant ce qui change lorsque [l’équipage se déplace]({{< relref "/docs/settings/positions" >}}).

## Les équilibres statiques

### Le centre de gravité
{{< columns >}}
Le dériveur possède un centre de gravité noté {{< katex >}}CG{{< /katex >}},comme tout objet entrant dans le champ d’attraction d’une planète, point d’application de la force de Newton: La pesanteur.

Cette force s’exerce verticalement de haut en bas.

En prenant le dériveur isolément (sans son équipage), son centre de gravité est invariable quelle que soit la position du bateau.

Par contre, une fois son équipage à bord, ce centre de gravité peut être modifié en fonction de la position du (des) navigateur(s).
<--->
{{< figure src="../images/cg.png" title="Centre de gravité" >}}
{{< /columns >}}
{{<hint info>}}Il peut aussi varier en fonction de l’eau qui est entrée dans le bateau durant la navigation.{{< /hint >}}

### Le centre de carène

{{< columns >}}
{{< figure src="../images/cc.png" title="Centre de carène" >}}
<--->
Le centre de carène {{< katex >}}CC{{< /katex >}} d’un dériveur est le centre de gravité de sa partie immergée.

Au centre de carène s’applique la poussé d’Archimède.

Elle s’exerce verticalement de bas en haut.
{{< /columns >}}
Le centre de carène varie selon l’inclinaison du voilier sur l’eau, sa gîte, son assiette longitudinale ou son enfoncement dans celle-ci.

### Déssalage

{{< columns >}}
Dans la stabilité latérale du dériveur, la pesanteur et la poussée d’Archimède forment un couple de
forces.
<--->
{{< figure src="../images/dessalage.png" title="Déssalage" >}}
{{< /columns >}}
Un bateau chaviré risque de faire chapeau à cause de ce couple de forces appelé ici couple de chavirage.

{{< columns >}}
{{< figure src="../images/ressalage.png" title="Ressalage" >}}
<--->
{{< /columns >}}
Si je me mets sur la dérive de mon bateau, je déplace mon centre de gravité et la conjonction des forces forme cette fois un couple de redressement.

## Equilibre dynamique

### Equilibre au vent arrière
{{< columns >}}
L’équilibre latéral au vent arrière est souvent délicat.

En cause, le couple de forces créé par la force aérodynamique {{< katex >}}Fa{{< /katex >}} et la résistance de la coque {{< katex >}}Fr{{< /katex >}}.
<--->
{{< figure src="../images/va.png" title="Equilibre par vent arriève" >}}
{{< /columns >}}
{{< hint info >}}Pour supprimer ce couple, sur les dériveurs à coque ronde, on préfèrera une légère contre-gîte de sorte que le point d’application de la force aérodynamique et celui de la résistance de carène s’alignent et équilibrent le bateau.{{< /hint >}}

### Equilibre sous les autres allures

#### Bateau à plat
{{< columns >}}
{{< figure src="../images/fb.png" title="Equilibre du bateau à plat" >}}
<--->
Supposons que la pesanteur, la poussée d’Archimède, les forces aéro et hydrodynamique ainsi que la résistance de carène s’exercent dans le même plan vertical.

Nous supposons donc qu’il n’y a pas de problème d’assiette latérale.
{{< /columns >}}
{{<hint info>}}Si le point d’application de la poussée vélique se trouve en arrière de la force anti-dérive, le voilier lofe car il est ardent.{{< /hint >}}

{{< columns >}}
Inversement, il abat si la force vélique s’exerce sur l’avant (le bateau est mou) C’est ce
principe qu’utilisent entre autre les planchistes pour contrôler leur direction.
<--->
{{< figure src="../images/fb2.png" title="Equilibre du bateau à plat" >}}
{{< /columns >}}

Le recul ou l’avancée du centre vélique est possible en dériveur grâce à:

* L’avancée ou le recul du mât
* Le réglage de la quête du mât
* La modification de l’assiette longitudinale du bateau (avancée ou recul de l’équipage)
* Le réglage du creux de la voile

#### Bateau gîté
{{< columns >}}
Avec la gîte, dans l’équilibre latéral du dériveur, le couple de lof entre la force vélique et la résistance de la coque augmente (remarque: La force anti-dérive accentue aussi la gîte). Si mon bateau lofe, cette auloffée réduit l’incidence du vent sur les voiles (la force vélique) et mon bateau se remettra alors à plat de lui-même.
<--->
{{< figure src="../images/nfb.png" title="Bateau gîté" >}}
{{< /columns >}}
{{< hint info >}}En revanche, la contre-gîte offre un couple qui fait abattre le dériveur. D’où l’importance de naviguer bateau plat pour éviter les corrections de cap avec la barre, ce qui freine énormément le voilier.{{< /hint >}}

Si par petit temps, mieux vaut un peu de gîte, c’est pour aider les voiles à se placer correctement.
## Tableau récapitulatif

|   Rendre son dériveur ardent   |         Moyens         |   Rendre son dériveur mou    |
|:------------------------------:|:----------------------:|:----------------------------:|
|         Reculer le mât         |          Mât           |        Avancer le mât        |
| Incliner le mât vers l’arrière |         Quête          | Incliner le mat vers l’avant |
|      Augmenter la surface      |      Grand-Voile       |     Diminuer la surface      |
|        Reculer le creux        |      Grand-Voile       |       Avancer le creux       |
|       Diminuer le creux        |      Grand-Voile       |      Augmenter le creux      |
|      Diminuer la surface       |          Foc           |     Augmenter la surface     |
|       Augmenter le creux       |          Foc           |      Diminuer le creux       |
|       Abaisser la dérive       |         Dérive         |      Relever la dérive       |
|        Avancer le poids        | Assiette longitudinale |      Reculer les poids       |
|       Donner de la gîte        |   Assiette latérale    |   Donner de la contre-gîte   |
