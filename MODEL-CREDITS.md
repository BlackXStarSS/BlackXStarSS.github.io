# Muscle figure credits

`figure.png` and `figure-id.png` (the front/back muscle figure on the Muscles, Workout and exercise screens) are images RepTrack rendered from the **Hoik muscle model** (https://github.com/kalibismail/hoik-muscle-model), which is adapted from **Z-Anatomy** by Gauthier Kervyn (https://github.com/Z-Anatomy/Models-of-human-anatomy) and **BodyParts3D**, © The Database Center for Life Science (Kousaku Okubo).

RepTrack's changes: smoothed the head, filled gaps at the wrists, ankles, neck, waist and hips, rendered flat front and back views in grey with dark lines between muscles, and made a matching map of 16 muscle areas used for highlighting and tapping.

The moving 3D body in the exercise demos (stored inside `index.html`) is made from the same Hoik muscle model and the same RepTrack fixes, packed into a small file and rigged to a simple skeleton so it can act out each exercise.

**Licence:** these two images and the 3D demo body are shared under Creative Commons Attribution-ShareAlike 4.0 International — https://creativecommons.org/licenses/by-sa/4.0/. If you change them and share them, use the same licence and keep these credits.

# 3D body credits

`body-male.glb` and `body-female.glb` are made from the **MakeHuman** base mesh and body shapes (https://github.com/makehumancommunity/makehuman):
- base mesh `base.obj`
- body shapes: young male / young female, plus muscle and weight shapes

MakeHuman released these assets as **CC0 1.0** (public domain), so they can be used for anything, including commercial apps, with no credit required. We credit MakeHuman anyway.

RepTrack's changes: set both bodies to a fairly muscular, lean young adult; removed the helper meshes (eyelashes, teeth, tongue, hair and clothing helpers); added painted-on shorts (both bodies) and a sports top (female body); marked 16 muscle areas used for highlighting and tapping. These files are also released as CC0 1.0.

The earlier Hoik muscle model (muscles.glb, body-extra.glb, CC BY-SA 4.0) is no longer used by RepTrack.
