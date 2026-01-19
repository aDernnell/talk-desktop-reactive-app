---
title: "Synchronisation Système de fichier - Interface graphique"
theme: default
fonts:
  provider: none
lineNumbers: true
transition: slide-left
colorSchema: all
aspectRatio: 16/9
drawings:
    persist: false
defaults:
    layout: default
layout: cover
hideInToc: true
---

# Synchronisation Système de fichier - Interface graphique

## Plongée dans l'architecture d'une application de bureau réactive

<span class="uppercase"><Constant name="speaker_name" /></span>

<aside>
    <div class="font-bold"><Constant name="event_name" /></div>
    <div><Constant name="event_date" /></div>
</aside>


---
hideInToc: true
---

# Au programme

<Toc minDepth="1" maxDepth="1" />

<Footer />

<style scoped>
.slidev-toc {
    font-size: 1.3rem;
    margin-top: 2rem; 
}
</style>

---
layout: section
---

# L'origine du besoin

<Footer />

---
level: 2
layout: scrollable-content
---

# Des fichiers référencés par leur chemin

<template v-slot:content>
<<< @/snippets/playlist.xspf xml
</template>

<Footer />

---
level: 2
---

# Erreur en cas de déplacement des fichiers

<img class="capture" v-drag="[230,123,502,338]" src="./res/vlc_playlist_error.png" />


<Footer />

---
level: 2
---

# Mais aussi...

<img class="capture" v-drag="[314,110,340,365]" src="./res/vscode_explorer_light.png" />


<Footer />

---
layout: section
---

# Ma solution

<Footer />

---
level: 2
dragPos:
  principe_svg: 72,243,828,265
---

# Le principe

<h2 class="inline">Pour chaque fichier surveillé : </h2><span>Création d'un identifiant unique stocké dans le fichier</span>

<h2 class="dense">Deux phases :</h2>

1. <span class="inline-code">Pull</span> : Scan initial des fichiers dans un répertoire donné au démarrage de l'application
2. <span class="inline-code">Push</span> : Ecoute des changements dans le répertoire

<v-drag pos="principe_svg">
    <PrincipeSvg />
</v-drag>

    
<Footer />

<style scoped>
h2.dense {
    margin-top: 0.4rem;
    margin-bottom: 0.3rem;
}
</style>
<!--
- Détection des changements sur les fichiers contenus dans un répertoire 
    - écoute des événements du système de fichiers émis par le système d'exploitation 
    - les évènements sont reçus au niveau du backend (Rust)
- Synchronisation Backend => Frontend 
    - Communictation entre le backend (Rust) et le frontend (JS) grâce à Tauri
    - les évènements sont synchronisés dans une base de données locale (IndexedDB)
- Interface graphique réactive aux changements de la base de données
-->

--- 
layout: section
---

# Inter Process Communication (IPC) avec Tauri

<BreadcrumbSvg  :highlightBlocks="[3,4]" :highlightArrows="[3]" />

<Footer />


---
level: 2
dragPos:
  tauri_ipc_svg: 146,224,682,263
---

# Tauri IPC

## Deux modes de communication :

- <span class="inline-code">Invoke</span> : appels de fonctions du frontend vers le backend - Remote Procedure Call (RPC)
- <span class="inline-code">Events</span> : émission d'évènements du backend vers le frontend ou du frontend vers le backend


<v-drag pos="tauri_ipc_svg">
    <TauriIPCSvg />
</v-drag>

<Footer />

---
level: 2
layout: scrollable-content
#src: ./mmd/schemas.md#1
---

# Tauri IPC : Execution de commandes synchrones

<template v-slot:content>
    <TauriInvokeSyncSvg />
</template>

<Footer />

---
level: 2
layout: scrollable-content
#src: ./mmd/schemas.md#2
---

# Tauri IPC : Emission d'évènements asynchrone

<template v-slot:content>
    <TauriAsyncLongTaskSvg />
</template>

<Footer />

---
level: 2
layout: scrollable-content
---

# Tauri IPC : Synthèse

<template v-slot:content>
    <IPCOverviewSvg />
</template>


<Footer />

--- 
layout: section
---

# Synchronisation IndexedDB avec Dexie.js

<BreadcrumbSvg  :highlightBlocks="[2,3]" :highlightArrows="[2]" />

<Footer />

---
level: 2
---

# Synchro IndexedDB : contenu des événements

```ts
// Contenu des événements émis par le backend via Tauri IPC
export type FsChangesChunk = {
    deletes: string[]; // chemins des fichiers supprimés
    updates: { [uid: string]: FileEntity }; // fichiers ajoutés ou modifiés
};
    
export type FileEntity = { 
    path: string;
    /* [...] données propres aux fichiers manipulés */
};
```
<br />
```json
{
    "deletes": [ "C:\\Users\\adernnell\\data\\Svelte.yaml" ],
    "updates": {
        "8f9a0b1c-2d3e-4f5a-6b7c-8d9e0f1a2b3c": {
            "path": "C:\\Users\\adernnell\\data\\test\\Svelte.yaml",
            /* [...] */
        }
    } 
}
```

<Footer />

---
level: 2
---

# Synchro IndexedDB : gestion des changements

```ts
listenToFsChangesChunk((event) => {
    const changesChunk: FsChangesChunk = event.payload;

    db.transaction('rw', db.entities, async () => {
        for (const path of changesChunk.deletes) {
            await db.entities.where({ path: path }).delete(); // Suppression
        }

        const items = chunkPayloadToEntities(changesChunk.updates);

        for (const item of items) {
            await db.entities.update(item.uid, { ...item }).then((updateCount) => { // Mise à jour
                if (updateCount == 0) {
                    await db.entities.add(item); // Ajout
                }
            });
        }
    }).catch((err) => {
        // [...]
    });
});
```

<Footer />

<!-- 
- Suppression en premier
- Suppression via Path
- Mise à jour via UID
- Déplacement = suppression + ajout
 -->

--- 
layout: section
---

# Réactivité avec  les stores Svelte et Dexie.js liveQuery()

<BreadcrumbSvg  :highlightBlocks="[1,2]" :highlightArrows="[1]" />

<Footer />

---
level: 2
---

# Réactivité : Stores Svelte

## Contrat d'interface:

- <span class="inline-code">subscribe</span> : Abonnement aux changements du store, retourne une fonction de désabonnement
- <span class="inline-code">set</span> : `(optionnel)` Met à jour la valeur du store et appelle les abonnés de manière synchrone

<div class="spacer" />

```ts
type Readable<T> = { subscribe: (callback: (value: T) => void) => () => void; };

type Writable<T> = Readable<T> & { set: (value: T) => void; };
```

## Utilitaires:

- <span class="inline-code">writable</span> : Construit un store modifiable
- <span class="inline-code">derived</span> : Construit un store dérivé à partir d'un ou plusieurs autres stores

<div class="spacer" />

```ts
 const writable = <T>(value: T): Writable<T>;

 const derived = <T>(stores: Readable<any> | Readable<any>[], callback: (...values: any[]) => T): Readable<T>;
```

<Footer />

<style scoped>
.spacer {
    height: 0.5rem;
}
</style>

<!--
Sous ensemble de la spécification ECMAScript Observable (TC39 - stage 1 Draft - 2017) :
https://github.com/tc39/proposal-observable 
-->

---
level: 2
dragPos:
  stores_svg: 145,114,682,393
---

# Réactivité : Stores Svelte

<v-drag pos="stores_svg">
    <StoresSvg />
</v-drag>

<Footer />

---
level: 2
---

# Réactivité : Dexie.js liveQuery()

## Permet de créer des requêtes réactives
- Monitore l'API Dexie.js lors de l'exécution de la requête
- Se base sur une structure de données de type <span class="inline-code">Range-Tree</span> pour détecter si la requête est impactée par une modification de données
- Utilise les <span class="inline-code">Observables</span> pour pousser les changements de résultats le cas échéant

<div class="spacer" />

```ts
const liveQuery = <T>(querier: () => T | Promise<T>): Observable<T>;
```

|           |   Single   |    Mutiple    |
| --------- | ---------- | ------------- |
| **Pull**  | Function   | Iterator      |
| **Push**  | Promise    | `Observable`  |

<Footer />

<style scoped>
.spacer {
    height: 0.5rem;
}
table {
    width: 50%;
    margin: 1.5rem auto;
}
</style>

<!--
Utilise une implémentation de Observable conforme à la spécification TC39 (stage 1 Draft - 2017)
-->

---
level: 2
---

# Réactivité : Dexie.js liveQuery()

```ts
const rows = writable<FileEntity[]>([]);
const nameSearchStore = writable('');
const typeFilterStore = writable<EntityType | undefined>(undefined);

const searchStore = derived([nameSearchStore, typeFilterStore], ([name, type]) => {
    return { name, type };
});

let observableSub: Subscription | undefined;

const searchUnsub = searchStore.subscribe((search) => { // Abonnement aux changements des filtres

    const queryObservable = liveQuery(() => { // Nouvelle requête réactive
        return doQueryWithFilters(search.name, search.type);
    });

    observableSub?.unsubscribe();
    observableSub = queryObservable.subscribe((newRows) => { // Abonnement aux changements de résultats
        rows.set(newRows); // Mise à jour de la vue
    });
});
```

<Footer />

---
layout: section
---

# Démo !

<Footer />

---
layout: section
---

# Questions

<Footer />
