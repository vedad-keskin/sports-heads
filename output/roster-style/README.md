# Original-roster style previews

Installed selection: Ribery from this folder is embedded as head 31. Toni uses the darker-haired, stubbled version from output/roster-style-v2/toni as the additional head 32. The game was rebuilt and both embedded images were verified against the selected PNGs.

- ribery/ribery-50x50.png: 50x50, 8 opaque colors.
- toni/toni-50x50.png: 50x50, 7 opaque colors.
- comparison.png: the two supplied original sprites on the left, Ribery and Toni on the right. Top row is actual 50x50 size; lower row is the same pixels enlarged 4x.
- Both sprites have binary transparency, flat palette, sparse facial features, thin existing-edge black outlines and narrow red shirt lines.
- These supersede the more detailed dot-eye and outline previews for the current style review.

## Inputs and method

Primary style references are the user's Desktop/258.png and Desktop/262.png. Identity references are the user's Ribery photo images.jpg and Luca_Toni_(crop).jpg. The built-in image_gen tool generated one simplified portrait per player. Each export-sprite.ps1 then exports exactly 50x50 pixels, limits colors to the original roster palette, and checks dimensions, color count, transparency and no silhouette expansion. No other player or game code was changed.

## Ribery exact prompt

Use case: stylized-concept.
Make ONE very simple low-detail Sports Heads Football Championship character head sprite. Images 1 and 2 are THE USER'S EXACT ART-STYLE TARGETS: actual original 50x50 game sprites 258.png and 262.png. Image 3 is ONLY a real-person IDENTITY reference.
Crucial: previous portraits were much too polished and detailed. Match these ORIGINAL crude little sprites, as if drawn by their original artist. Small simple cartoon head, mostly flat skin, very thin 1-pixel black outline, almost no facial modeling. This is NOT an attractive pixel-art portrait, detailed caricature, retro RPG portrait or refined illustration. Do NOT embellish.
Follow reference 2's anatomy and proportions closely: compact rounded head filling approximately 39x46 logical pixels in a transparent 50x50 canvas, large flat cheek, small simply drawn nose near the right edge, tiny one-pixel dark eye dots/short eye marks, minimal understated brows, tiny thin mouth. Right-facing three-quarter pose. Keep a visible margin at the right edge so eye/nose do not merge with a black border. Minimal thin outer black line, NEVER a heavy outline or filled black cheek.
Use just two peach skin tones for these light-skinned characters, the same #FDDDAE and #EDAC78 as reference 2. NO gradients, realistic highlights, cheek modeling, under-eye bags, wrinkle patterns, pores, skin texture, dithering or glossy rendering. Hair is one dark brown mass #292323 with only a few sparse simple brown #735835 strokes, much like the rough original hair marks: no gray highlight ribbons, detailed curls or shiny textured hair. Facial marks are sparse and very thin, like references 1-2. Rough original Flash-era game-art simplicity.
Shirt is ONLY a small narrow red #BF1508 line at the base of the head, like reference 1's red neckline. No shoulders, body, broad collar, white trim, logo or sponsor. Native logical resolution exactly 50x50, at most 8-9 flat opaque colors plus real transparent alpha background. If a larger delivery is unavoidable, enlarge the SAME primitive 50x50 sprite with nearest-neighbor square pixels; do not draw extra detail.
One isolated head only, no text, scene, labels or panels. Subject: FRANCK RIBERY. Recognizability ONLY through short dark hair with high hairline, slightly longer nose, a tiny tan cheek-scar stroke and a few small dark goatee marks, slightly crooked small smile. No full beard mask, big moustache block or prominent teeth. Make the facial detail as sparse and fine as reference 2, NOT the realism of the photo.

## Toni exact prompt

Use case: stylized-concept.
Make ONE very simple low-detail Sports Heads Football Championship character head sprite. Images 1 and 2 are THE USER'S EXACT ART-STYLE TARGETS: actual original 50x50 game sprites 258.png and 262.png. Image 3 is ONLY a real-person IDENTITY reference.
Crucial: previous portraits were much too polished and detailed. Match these ORIGINAL crude little sprites, as if drawn by their original artist. Small simple cartoon head, mostly flat skin, very thin 1-pixel black outline, almost no facial modeling. This is NOT an attractive pixel-art portrait, detailed caricature, retro RPG portrait or refined illustration. Do NOT embellish.
Follow reference 2's anatomy and proportions closely: compact rounded head filling approximately 39x46 logical pixels in a transparent 50x50 canvas, large flat cheek, small simply drawn nose near the right edge, tiny one-pixel dark eye dots/short eye marks, minimal understated brows, tiny thin mouth. Right-facing three-quarter pose. Keep a visible margin at the right edge so eye/nose do not merge with a black border. Minimal thin outer black line, NEVER a heavy outline or filled black cheek.
Use just two peach skin tones for these light-skinned characters, the same #FDDDAE and #EDAC78 as reference 2. NO gradients, realistic highlights, cheek modeling, under-eye bags, wrinkle patterns, pores, skin texture, dithering or glossy rendering. Hair is one dark brown mass #292323 with only a few sparse simple brown #735835 strokes, much like the rough original hair marks: no gray highlight ribbons, detailed curls or shiny textured hair. Facial marks are sparse and very thin, like references 1-2. Rough original Flash-era game-art simplicity.
Shirt is ONLY a small narrow red #BF1508 line at the base of the head, like reference 1's red neckline. No shoulders, body, broad collar, white trim, logo or sponsor. Native logical resolution exactly 50x50, at most 8-9 flat opaque colors plus real transparent alpha background. If a larger delivery is unavoidable, enlarge the SAME primitive 50x50 sprite with nearest-neighbor square pixels; do not draw extra detail.
One isolated head only, no text, scene, labels or panels. Subject: LUCA TONI. Recognizability ONLY through dark medium-length swept-back hair, ONE simple loose lock beside the temple, a long narrow nose and a small neutral slightly parted mouth. Almost clean-shaven; at most 2-3 tiny stubble marks, NOT a goatee or beard. Make his hair just a simple chunky silhouette with a few brown lines, as rough and simple as reference 2.

