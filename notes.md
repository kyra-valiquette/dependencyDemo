# Étapes pour utiliser un service du module X dans un service du module Y
0. Rendre le service du module X injectable: avoir un @Injectable et qu'il soit dans la liste du provider du module X
1. rendre le service du module X disponible pour les autres: ajouter le service dans la liste d'exports du module X
2. Ajouter le module X à la liste d'imports du module Y
3. Ajouter le module X dans le module Y

# Les 3 scopes
- DEFAULT : au démarrage de l'app - singleton
- REQUEST : à chaque requête, une instance pour tous
- TRANSIENT : à chaque injection

