# Ribery and Toni — roster style, revision 2

The user selected Toni from this revision ("Toni after") and Ribery from output/roster-style/ribery ("Ribery before"). Both are now installed in build/60fps_patch1.swf as heads 32 and 31 respectively. The narrower Ribery in this folder remains an unselected preview.

- ribery/ribery-50x50.png: 50x50, 8 opaque colors. Head width reduced from 41 to 38 pixels, with the scar moved toward the visible ear and made darker.
- toni/toni-50x50.png: 50x50, 8 opaque colors. Same 39-pixel head width; mostly black hair and sparse brown jaw/chin stubble.
- comparison.png shows before/after pairs, at native 50x50 and 4x enlargement.
- Both retain thin outlines, small eye marks, a narrow red Bayern shirt line and transparent backgrounds.

Built-in image_gen performed the edits, using the previous native sprites as edit targets, original 262.png for style, and the user's photos for identity. The existing native export scripts were reused with the new artwork crop bounds and explicit target widths. Checks passed for exact 50x50 size, limited palette, binary transparency, Ribery's narrower head, and increased black in Toni's hair.

## Ribery exact prompt

Edit the approved tiny 50x50 player sprite in Image 1. Image 2 is the user's original roster style reference: retain exactly its crude, sparse Flash-game pixel cartoon look. Image 3 is a photo for identity only. Make ONLY the requested small changes below; do not polish, beautify or increase detail.
Keep the existing tiny dot eyes, fine facial lines, expression, pale peach skin, only one tan skin shade, thin black existing-edge contour, and tiny red shirt line under the head. No shoulders, torso, broad collar, white trim or clothing details. Do not thicken the black outline or merge eye/nose with the right facial border.
Native logical canvas exactly 50x50, head approximately 46 pixels high with small transparent margins. Sparse 1-pixel feature strokes and only 7-9 flat opaque colors. Palette: pale peach #FDDDAE, tan #EDAC78, muted scar/stubble tan #D38D55, brown #735835, very dark brown #292323, black #000000, optionally offwhite #F5FBF7, red #BF1508. No gradients, realistic shading, texture, dithering, extra hair strands or more refined pixel portrait rendering. Keep the approved simple drawing and recognizable identity.
Genuine transparent background; one character only; no text, labels, comparison or background panel. If a larger delivery is necessary, nearest-neighbor enlarge the SAME sparse 50x50 logical drawing without extra detail. Requested changes for RIBERY ONLY: 1. Narrow the head slightly, by about THREE logical pixels overall, from about 41 to 38 pixels wide while retaining its 46-pixel height. Do not shrink the whole character or change the hairstyle. 2. Reduce the large empty cheek space between the visible ear and the scar: move the scar about THREE native pixels toward the visible ear (toward the LEFT in the image), so it lies just in front of that ear rather than in the middle of the cheek. 3. Make this scar more legible with one thin, slightly bent, 5-6-pixel-long muted brown/tan stroke, stronger than the skin shadow. It must read clearly at 50x50 but must NOT be a big black/red slash or a thick mark. Retain the small crooked mouth and sparse goatee, unchanged. Preserve all other approved features.

## Toni exact prompt

Edit the approved tiny 50x50 player sprite in Image 1. Image 2 is the user's original roster style reference: retain exactly its crude, sparse Flash-game pixel cartoon look. Image 3 is a photo for identity only. Make ONLY the requested small changes below; do not polish, beautify or increase detail.
Keep the existing tiny dot eyes, fine facial lines, expression, pale peach skin, only one tan skin shade, thin black existing-edge contour, and tiny red shirt line under the head. No shoulders, torso, broad collar, white trim or clothing details. Do not thicken the black outline or merge eye/nose with the right facial border.
Native logical canvas exactly 50x50, head approximately 46 pixels high with small transparent margins. Sparse 1-pixel feature strokes and only 7-9 flat opaque colors. Palette: pale peach #FDDDAE, tan #EDAC78, muted scar/stubble tan #D38D55, brown #735835, very dark brown #292323, black #000000, optionally offwhite #F5FBF7, red #BF1508. No gradients, realistic shading, texture, dithering, extra hair strands or more refined pixel portrait rendering. Keep the approved simple drawing and recognizable identity.
Genuine transparent background; one character only; no text, labels, comparison or background panel. If a larger delivery is necessary, nearest-neighbor enlarge the SAME sparse 50x50 logical drawing without extra detail. Requested changes for LUCA TONI ONLY: 1. Darken the hair to predominantly pure BLACK #000000, with only a few very dark brown #292323 pixels hinting at the waves. Remove the bright brown/golden hair-highlight streaks. Preserve the approved medium-length swept-back hair shape and single temple lock. 2. Add short STUBBLE beard using roughly 6-10 sparse single dark-brown #735835 pixels along the lower cheek, jaw and chin; keep skin visible between them. NO solid dark beard band, thick beard, goatee or large moustache. The sparse stubble must read at native 50x50 and fit the original game style. Keep head width about 39 pixels and height about 46 pixels and retain the same mouth, eyes, nose and expression.

## Re-export

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File output/roster-style-v2/ribery/export-sprite.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File output/roster-style-v2/toni/export-sprite.ps1
```

