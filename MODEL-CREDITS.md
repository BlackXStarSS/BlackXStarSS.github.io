# 3D muscle model credits

`muscles.glb` is the **Hoik muscle model** (https://github.com/kalibismail/hoik-muscle-model), included here unchanged.

- Adapted from **Z-Anatomy**, the libre 3D atlas of anatomy, by Gauthier Kervyn (https://github.com/Z-Anatomy/Models-of-human-anatomy), CC BY-SA 4.0.
- Z-Anatomy is based on **BodyParts3D**, © The Database Center for Life Science (Kousaku Okubo), CC BY-SA 2.1 Japan (https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html).
- The Hoik model's own changes, as described by its author: muscle meshes selected and grouped into 44 gym-style regions, simplified for real-time use, textures removed, shading baked into vertex colours, and scale normalised.

**Licence:** the model is distributed under Creative Commons Attribution-ShareAlike 4.0 International — https://creativecommons.org/licenses/by-sa/4.0/. If you change `muscles.glb` and share it, share it under the same licence and keep these credits.

## body-extra.glb

`body-extra.glb` is a small file RepTrack made from the Hoik muscle model, so it is also licensed CC BY-SA 4.0 with the credits above. Changes from the original:
- the head (`body_context`) is the model's own head with its lighting directions (normals) recalculated so the face shades evenly;
- `body_fill` adds simple solid shapes at the wrists, ankles, neck, waist and hips, built from the shape of the surrounding muscles, so the gaps between tendons don't show through.

`muscles.glb` itself is included unchanged. RepTrack's own code (index.html, sw.js) is separate from the model.
