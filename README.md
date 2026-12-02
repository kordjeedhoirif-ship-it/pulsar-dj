# Pulsar DJ

Logiciel de mix DJ qui tourne dans le navigateur : 2 decks, stems IA calculés sur l'appareil (aucun envoi), pads, FX, sampler, enregistrement.

Ouvrir sur iPhone : Safari → l'adresse du site → Partager → « Sur l'écran d'accueil ».

## Crédits

- Samples Rewind, Backspin, Impact et Kick 808 : enregistrements de freesound.org, domaine public (CC0), via la banque de sons de Sonic Pi.
- Séparation des stems : SCNet (Weinan Tong et al., « SCNet: Sparse Compression Network for Music Source Separation », ICASSP 2024) — code et poids © 2024 starrytong, licence MIT (voir models/LICENSE-SCNet.txt) — converti en ONNX pour le navigateur ; modèles voix MDX-Net (UVR). Tout s'exécute sur l'appareil avec onnxruntime-web.
