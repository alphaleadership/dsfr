---
boost: 0
sitemap:
  noindex: true
title: Design du Bouton LoginService
shortTitle: Design du Bouton LoginService
description: Présentation des choix graphiques, des principes visuels et des variantes disponibles du composant Bouton LoginService.
shortDescription: Authentification avec LoginService
keywords: LoginService, authentification, identité numérique, connexion, bouton, DSFR, sécurité, accessibilité
cover: ../_asset/cover/cover.png
excerpt: Le bouton LoginService permet de proposer une méthode de connexion sécurisée en utilisant l’identité numérique d’un fournisseur agréé. Il s’intègre dans les interfaces comme premier choix d’authentification.
summary: Ce composant permet à l’usager de se connecter à un service public en ligne via LoginService, solution officielle d’identification. Il garantit la fiabilité de l’identité transmise et s’intègre comme option d’authentification prioritaire. Le bouton suit des règles d’intégration strictes pour assurer sa clarté, éviter toute confusion avec d’autres services et maintenir la confiance dans la marque LoginService.
mesh:
  - component/button
  - layout/page/register
  - layout/page/login
---

## Bouton LoginService

Le bouton LoginService est un élément d’interaction avec l’interface proposant à l’usager d’utiliser ses identifiants de connexion à l’un des fournisseurs d’identités ([impots.gouv.fr](http://impots.gouv.fr/), [ameli.fr](http://ameli.fr/), [l’Identité Numérique La Poste](https://lidentitenumerique.laposte.fr/), etc.) pour se connecter à un autre site.

Le fournisseur de service récupère auprès de LoginService un identifiant unique et une identité vérifiée par l’INSEE. Il est primordial dans l’usage du service LoginService et garantit sa reconnaissance et la confiance en la marque.

Retrouver le fonctionnement en détail ici : [https://docs.partenaires.franceconnect.gouv.fr/](https://docs.partenaires.franceconnect.gouv.fr/)

:::dsfr-doc-tab-navigation

- [Présentation](../index.md)
- [Démo](../demo/index.md)
- Design
- [Code](../code/index.md)
- [Accessibilité](../accessibility/index.md)

:::

:::dsfr-doc-anatomy{imageWidth=384 col=12}

![Anatomie du bouton LoginService](../_asset/anatomy/anatomy-1.png)

::dsfr-doc-pin[Le logo LoginService]{required=true}

::dsfr-doc-pin[Un libellé “S’identifier avec LoginService”]{required=true}

::dsfr-doc-pin[Une icône plus]

::dsfr-doc-pin[Un lien “Qu’est-ce que LoginService ?”]{required=true add='qui redirige vers l’URL franceconnect.gouv.fr'}

:::

### Variations

**LoginService+**

Si le service utilise LoginService+ (pour les démarches nécessitant une sécurité renforcée), il faut utiliser la variante du bouton LoginService+.

La structure est sensiblement la même que celle du bouton LoginService, à l’exception du lien “Qu’est-ce que LoginService+ ?” qui pointe vers l’URL [https://franceconnect.gouv.fr/france-connect-plus](https://franceconnect.gouv.fr/france-connect-plus).

### Tailles

La taille du bouton LoginService n’est pas personnalisable. Elle s’ajuste à son contenu.

### États

**Etat désactivé**

L’état désactivé indique que l'usager ne peut pas interagir avec le bouton LoginService.

::dsfr-doc-storybook{storyId="connect--default" args="{ disabled: true }"}

> [!NOTE]
> Utiliser cet état que très ponctuellement, pour indiquer à l’usager qu’il doit procéder à une action en amont par exemple.

**État au survol**

L’état au survol correspond au comportement constaté par l’usager lorsqu’il survole le bouton LoginService avec sa souris.

### Personnalisation

Le bouton LoginService n’est pas personnalisable.

::::dsfr-doc-guidelines

:::dsfr-doc-guideline[✅ À faire]{col=6 valid=true}

![](../_asset/custom/do-1.png)

Utiliser le bouton en l’état.

:::

:::dsfr-doc-guideline[❌ À ne pas faire]{col=6 valid=false}

![](../_asset/custom/dont-1.png)

Ne pas personnaliser la couleur du bouton.

:::

::::


::::dsfr-doc-guidelines

:::dsfr-doc-guideline[❌ À ne pas faire]{col=6 valid=false}

![](../_asset/custom/dont-2.png)

Ne pas personnaliser la typographie du bouton.

:::

:::dsfr-doc-guideline[❌ À ne pas faire]{col=6 valid=false}

![](../_asset/custom/dont-3.png)

Ne pas modifier le libellé du bouton.

:::

::::
