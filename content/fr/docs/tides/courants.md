---
description: "Lisez les flèches de courant sur la carte et tracez une route fond pour comprendre comment compenser la dérive."
subtitle: "Vous visez une bouée, mais le courant vous décale. À partir de l’heure de passage, trouvez la bonne flèche sur la carte et tracez votre déplacement sur le fond."
title: "Tracer la route fond et compenser le courant"
practice: 4
weight: 24
---

## Du calendrier à la bonne flèche

Les variations de niveau liées à la marée entraînent des déplacements d’eau que le relief et la profondeur modifient. Le flot correspond au courant de marée montante, le jusant à celui de la descendante. À la renverse le courant change de sens. L’étale de courant, quand il devient très faible, peut être décalée par rapport à la pleine ou basse mer locale.

1. Lisez le port de référence de l’atlas et sa légende. Ramenez toutes les heures au même fuseau. Si la pleine mer de référence est à 14 h 20, utilisez la planche PM − 2 à 12 h 20.

2. Relevez la direction **vers laquelle** porte le courant et la vitesse correspondant aux conditions de vive-eau ou morte-eau selon la légende. Vérifiez l’unité. La flèche de courant se lit à l’inverse de la provenance du vent.

3. Comparez les flèches à la pointe, au large et derrière l’île. Un passage resserré peut accélérer le courant. Une zone abritée du vent peut rester traversée par le courant.

## Additionner les déplacements

Le cap indique où pointe l’étrave. La route surface tient compte de la dérive due au vent. La route fond ajoute le courant. Prenez une même durée pour les deux vecteurs.

<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangle des vitesses, nord en haut" width="100%" viewBox="0 0 520 300"><rect width="520" height="300" rx="12" fill="#edf7fa"/><g font-family="sans-serif" font-size="16" fill="#14364d"><path d="M180 250L180 50" fill="none" stroke="#126686" stroke-width="3" stroke-dasharray="none"/><path d="M180 50L330 50" fill="none" stroke="#b64a14" stroke-width="3" stroke-dasharray="none"/><path d="M180 250L330 50" fill="none" stroke="#146747" stroke-width="3" stroke-dasharray="7 4"/><path d="M172 65L180 50L188 65Z" fill="#126686"/><path d="M315 42L330 50L315 58Z" fill="#b64a14"/><text x="160" y="269">A</text><text x="158" y="49">B</text><text x="340" y="52">C</text><text x="192" y="31">3 kn → E</text><text x="20" y="149">Surface • 4 kn N</text><text x="274" y="167">Fond • 5 kn</text><text x="275" y="191">037°</text><text x="395" y="28">N ↑</text></g></svg>

Exemple fictif sur 15 minutes. De A à B, 4 nœuds vers le nord donnent 1 mille. De B à C, 3 nœuds vers l’est ajoutent 0,75 mille. AC mesure 1,25 mille, soit 5 nœuds au fond vers 037° environ. Le triangle représente les composantes simultanées.

**À 4 nœuds surface, quelle route surface viser pour suivre le nord avec ce courant ?**

{{< details title="Correction" >}}
Il faut 3 nœuds vers l’ouest. L’angle vaut arcsin(3/4) ≈ 48,6° à l’ouest du nord, soit **311°**. La progression nord tombe à √(16 − 9) ≈ 2,65 nœuds. Vérifiez que le vent permet cette allure, puis corrigez le cap pour la dérive du bateau.
{{< /details >}}

**La vitesse surface tombe à 2 nœuds. Peut-on maintenir la même route fond ?**

{{< details title="Correction" >}}
Non, même toute la vitesse vers l’ouest ne compense pas les 3 nœuds vers l’est. Révisez le plan avant la pointe. Contrôlez les alignements et le temps restant pour rejoindre un abri.
{{< /details >}}

[Revenir à ma grille]({{< relref "/docs/annexes/self-evaluation" >}})

[Shom, atlas des courants](https://services.data.shom.fr/static/specifications/Descriptif_contenu_produit_Atlas_courant2D_netcdf.pdf) · [Shom](https://maree.shom.fr/)
