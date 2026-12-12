# SEO lot 4 (12 Dec 2026)

Note interne, exclue du site publié (`_config.yml`, `exclude`).

## Pages

| URL | Requête visée | Titre (≤ 70 car.) |
|---|---|---|
| /ps2-style-graphics-godot/ | ps2 style graphics godot | PS2 style graphics in Godot 4: the settings, step by step |
| /ps2-style-graphics-unity/ | ps2 style graphics unity | PS2 style graphics in Unity: URP and Built-in settings |
| /ps2-style-blender/ | ps2 style blender, ps2 look blender | PS2 style in Blender: models, textures, baking and export |
| /ps2-style-graphics/ (réécrite en page résumé) | ps2 style graphics | inchangé |
| /ps1-style-characters/ | ps1 style character, psx character model, ps1 character model | PS1 style character models: what makes them PS1, with a gallery |
| /psx-style-houses/ | psx style house, ps1 house model, low poly house ps1 | PSX style house models: how PS1 houses are built, with a gallery |
| /ps1-look-without-ai-prompts/ | ps1 graphics ai prompt, ps1 style ai, psx ai art | PS1 graphics AI prompt vs real low-poly models for your game |
| /solo-dev-asset-pipeline/ | solo game dev, solo game development process | Solo game development process: an asset pipeline that ships |

Soit 7 nouvelles pages et 1 page réécrite (la demande disait « 6 new + 1 rewrite », mais la liste numérotée contient 7 nouvelles URL).

Longueur du texte (hors en-tête et liens) : de 657 à 1 127 mots.

Chaque page a les éléments suivants :
- une réponse directe en 2 phrases ;
- des étapes et un tableau ;
- des captures réelles hébergées sur img.itch.zone ;
- un produit cité une fois (plus l'échantillon gratuit quand il existe) ;
- le même `<head>` que les guides existants (title, description, canonical, Open Graph, JSON-LD).

Les deux galeries ont en plus un bloc `ImageGallery` avec un `ImageObject` par figure (URL, taille, légende, description).

La page résumé /ps2-style-graphics/ garde son URL, sa réponse directe et le tableau PS1 / PS2. Ses trois sections par outil sont remplacées par 2 à 3 lignes chacune, avec un lien vers le guide détaillé. `datePublished` reste au 11 Dec, `dateModified` passe au 12 Dec.

## Suggestions Google lues le 12 Dec 2026 (suggestqueries, client=firefox)

- **PS2 :**
  - « ps2 style graphics godot » renvoie elle-même. « godot ps2 » renvoie godot ps2 graphics, shader, style, ps2 filter godot.
  - « ps2 style graphics unity », « unity ps2 graphics » et « ps2 style unity » renvoient les mêmes formulations.
  - « ps2 style blender » renvoie ps2 style graphics / models / character / textures blender. « ps2 look blender » renvoie elle-même. « ps2 blender » renvoie blender ps2 style / shader / lighting.
  - « ps2 style graphics godot 4 » : aucune suggestion.
- **Personnages :**
  - « ps1 style character » renvoie model, blender, 3d model, creator, model free, textures.
  - « psx character model » renvoie models free, rigged, base, template, psx player model.
  - « ps1 character model » renvoie poly count, free, blender, base.
- **Maisons :**
  - « psx style house » renvoie elle-même et ps1 style house.
  - « ps1 house model » renvoie psx house model, ps1 house 3d model.
  - « psx house » renvoie interior, assets, pack, itch io, free.
  - « low poly house ps1 » renvoie ps1 low poly house.
- **IA :**
  - « ps1 graphics ai prompt » renvoie elle-même et ps1 prompt examples.
  - « ps1 style ai » renvoie prompt, generator, image generator.
  - « psx ai art » renvoie ps1 ai art.
- **Solo dev :**
  - « solo game dev » renvoie solo game development, solo game development process, reddit.
  - « solo game dev assets » : aucune suggestion.

## Faits lus sur itch.io le 12 Dec 2026 (prix normal public)

- **PS2 Horror Apartment :** 7.99 USD.
  - 122 modèles, props de 124 à 3 816 triangles, textures surtout 256 px (512 px sur les grandes surfaces).
  - Échantillon gratuit de 6 modèles en GLB, FBX et OBJ ; build web Godot 4 de la démo.
- **PSX Horror NPCs & Monsters :** 6.99 USD.
  - 12 personnages riggés, 36 animations, 452 à 696 triangles, 20 os (23 pour le chien), un atlas 128x128 par personnage.
  - Licence : « Royalty-free in commercial and non-commercial games, no credit required; no resale or redistribution of the raw files. »
- **Free PSX Horror NPCs Sampler :** prix libre, 6 personnages de 496 à 668 triangles, licence CC0 1.0 (citée).
- **Packs de maisons :**
  - PSX 90s House Interior : 5.99, 90 modèles, 26 à 564 triangles, 95 PNG de 64 et 128 px.
  - PSX Haunted Victorian Mansion : 5.99, 90 modèles, 48 à 524 triangles, atlas 128.
  - PSX Cabin in the Woods & Cult : 5.99, 90 modèles, 36 à 660 triangles, atlas 128.
  - PSX Rural Farm & Barn : 5.99, 90 modèles, 36 à 548 triangles, atlas 128.
  - PSX Apartment Block : 5.99, 90 modèles, 32 à 600 triangles, atlas 128, couloir sur une grille de 4 m.
  - PSX Christmas & Winter Town : 5.99, 83 modèles, 16 à 984 triangles, 91 PNG de 64 et 128 px.
  - PSX Modern Town : 9.99, 251 modèles dont 15 maisons, un atlas 512 px, 28 à 7 494 triangles (médiane 332).
  - Free PSX 90s House Sampler : 5 modèles, CC0 1.0.
- **PSX 3D Mega Bundle :** 45.99 USD, « all 60 Lowbit Lab PS1-style 3D packs (5,972 low-poly models) », avec les futurs packs.
  - Licence : « use in commercial and non-commercial games; no resale or redistribution of the assets themselves ».
  - La page dit aussi que les packs n'ont pas été testés dans Unity ni Unreal ; c'est repris sur la page.
- **Free PSX Starter Pack :** prix libre, 55 modèles de 11 packs en GLB sous CC0.
  - Le téléchargement Extras (textures, skyboxes) n'est pas CC0 ; les deux licences sont citées.

Volontairement non mentionnés : le calendrier de l'Avent, les promos à 60 %, les remises après achat et le « kit promo » de la page Mansion.

## Images

Toutes les images sont des captures de nos pages itch.io, téléchargées et regardées avant d'écrire le texte alternatif.

- Godot : la scène basse résolution de l'appartement PS2 (GIF 480x270).
- Unity : la planche cuisine et salle de bain (488 à 2 704 triangles).
- Blender : la planche salon et chambre (188 à 3 816 triangles).
- Personnages : 7 images (5 du pack NPC, 2 du sampler gratuit).
- Maisons : 12 images, 1 ou 2 par pack.
- IA : 2 rendus 427x240 de la page Starter. La page Starter précise que ses scènes sont faites avec les packs complets ; c'est dit sur la page.
- Solo dev : 2 images de la page Mega Bundle (rue isométrique, couloir d'hôpital).

## Sources techniques vérifiées

- **Godot :** ProjectSettings (scaling_3d, texture_mipmap_bias avec sa formule log2(scale) + bias, anisotropic_filtering_level, msaa_3d, soft_shadow_filter_quality, force_vertex_shading), BaseMaterial3D, Environment (fog, glow, ssao, ssil, sdfgi, ssr, tonemap, adjustment).
- **Unity 6 :** Default texture type, URP Asset (Render Scale, Upscaling Filter, Additional Lights Per Vertex, Soft Shadows, SH Evaluation Mode), Simple Lit, Bloom, Film Grain, Lighting window (fog), Quality (Pixel Light Count), Per-pixel and per-vertex lights.
- **Blender :** Image Texture node, Render Baking (cible Active Color Attribute, types Ambient Occlusion et Diffuse), EEVEE Raytracing, Sampling et Film, Glare node, Shade Auto Smooth, glTF exporter (Use Vertex Color: Material).

## Maillage interne

- make-a-ps1-game renvoie vers les personnages et les maisons.
- avoid-the-ai-look renvoie vers la page (c).
- make-money-indie-games et free-cc0-low-poly-models renvoient vers la page (d).
- blender-ps1-style renvoie vers PS2 Blender.
- godot-ps1-graphics et unity-ps1-graphics renvoient vers leurs guides PS2.
- ps2-style-horror renvoie vers les guides PS2 Godot et Unity.

Ce sont uniquement des ajouts dans « Related guides » ; le fond de ces pages ne change pas.

Les nouvelles pages sont aussi ajoutées dans la liste Guides de l'accueil et dans llms.txt (une ligne par page).

## Sitemap : constats

- **Fichier :**
  - Pas de BOM, `<?xml` à l'octet 0, aucun espace avant, encodage UTF-8 (le contenu est en ASCII).
  - Analysé sans erreur par Python ElementTree et par xmllint.
  - 36 URL après ce lot (29 + 7 nouvelles), lastmod 2026-12-12 pour les nouvelles et pour les pages modifiées : accueil, ps2-style-graphics et les 8 pages qui ont reçu un lien.
- **Version en ligne avant merge :**
  - https://lowbitlab.github.io/sitemap.xml répond HTTP 200, `content-type: application/xml`, 3 011 octets, 29 URL, sans BOM.
  - Même réponse avec un user-agent Googlebot, sans en-tête X-Robots-Tag.
  - http:// redirige en 301 vers https://.
- **URL du sitemap :**
  - Les 29 URL en ligne répondent toutes 200, sans redirection, avec la barre finale telle qu'elle est servie.
  - La variante sans barre finale redirige en 301 ; elle n'est pas dans le sitemap.
  - Les 7 nouvelles URL répondent 404 jusqu'au merge.
- **robots.txt :** HTTP 200, text/plain, avec la ligne `Sitemap: https://lowbitlab.github.io/sitemap.xml`.
- **Jekyll :**
  - Pas de `.nojekyll` dans le dépôt.
  - Le build Jekyll local copie sitemap.xml et sitemap.txt à l'identique (comparaison octet par octet). Aucune configuration Jekyll n'est ajoutée, sauf la ligne `exclude` pour cette note.
- **Nouveau fichier :** /sitemap.txt contient les mêmes 36 URL, une par ligne, générées depuis sitemap.xml pour rester synchronisées.
- **Conclusion :** rien côté fichier n'explique le « Couldn't fetch ». À essayer dans Search Console :
  - vérifier que la propriété est bien le préfixe d'URL `https://lowbitlab.github.io/` ;
  - supprimer puis soumettre de nouveau `sitemap.xml` ;
  - lancer « Tester l'URL en direct » sur l'URL du sitemap ;
  - soumettre aussi `sitemap.txt`.

## Contrôles avant la PR

- html-validate : aucune erreur sur les 16 pages créées ou modifiées. JSON-LD valide sur toutes les pages.
- Playwright sur le serveur local, à 1366 px et 390 px :
  - aucun débordement horizontal ;
  - toutes les images se chargent.
  - Une image de la page Mega Bundle (`Jm%2BU8f.png`, le centre commercial) répondait 404 dans Chromium alors que curl recevait 200. Elle a été remplacée par le couloir d'hôpital, qui se charge partout.
- Liens : 145 URL vérifiées. Hors pages pas encore publiées, seuls deux liens déjà présents sur l'accueil n'ont pas pu être vérifiés depuis cet environnement : github.com/lowbitlab/godot-ps1-look (403 du proxy) et sketchfab.com (hôte bloqué).
- Recherche de texte en double avec les pages existantes (fenêtres de 10 mots) : seuls restent l'en-tête commun « Last checked », les licences citées et la formule de prix. Une phrase reprise de unity-ps1-graphics a été réécrite.
- Mot « AI » : présent seulement sur /ps1-look-without-ai-prompts/ et dans les liens vers /avoid-the-ai-look/.

## Notes

- **Nombre de packs du Mega Bundle :** les pages des packs disent encore « 59 packs / 5,826 models » ou « 5,000+ ». La page du Mega Bundle dit 60 / 5 972 ; c'est ce chiffre qui est utilisé.
- **Autres personnages :** PSX Horror Game Template v2 réutilise la silhouette encapuchonnée du pack NPC comme poursuivant. Ce n'est pas un pack de personnages, il n'est donc pas ajouté à la galerie. Aucune autre page du store ne montre de personnages.
- **Fichiers non touchés :** googlec6ad589bb657f30d.html et 94fbe8c72d53a061.txt.
