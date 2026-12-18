# Ribery replacement concepts

Generated with the built-in image_gen tool. These are three concept alternatives, not injected game assets.

- 01-classic.png: restrained expression and closest original-roster direction.
- 02-angular.png: longer nose, sharper face, crooked smirk.
- 03-rounded.png: fuller cheeks, larger eyes, friendly grin.

Open comparison.html to compare original heads, current Ribery, and all three options at 50x50 display size and enlarged. Generated concepts are 1024x1024 transparent PNGs; their internal padding and pixels need final alignment/cleanup for a production 50x50 sprite. The game asset and build remain unchanged.

## Investigation

- scripts/build-60fps.bat loads decompiled/images/901.png.
- scripts/inject-custom-head.js embeds bitmap 901 and shape 903, cloning shape 263 (bitmap 262), then appends frame 31 to sprite 316 (Heads_46).
- The template is 50x50, with local origin at approximately (-25.15, -26.15).
- ChoosePlayer2P_75.as cycles heads 1-28, 30 (Bear), 31 (Ribery); frame 29 is skipped.
- The selection screen and match render use the same head frames. resolveHeadName(31) returns Ribery.
- Head size power-ups display at 0.5x and 1.5x, so native-size readability matters.
- The single-player selector follows teamList, rather than the expanded two-player head cycle.
- Existing unrelated issue: the single-player bear upgrade uses YourHead.totalFrames in initLevel and frame23, so adding frame 31 changed that target from Bear to Ribery. This was not changed for this art exploration.

## Replacement after selection

Finalize the chosen design on the existing 50x50 transparent canvas, preserving head scale and anchor. Replace decompiled/images/901.png and rebuild using scripts/build-60fps.bat. Keeping frame 31 reuses the existing selection/name paths. Verify both players, selection preview, and size power-ups in Ruffle.

## Reference roles

decompiled/images/262.png, 256.png, 280.png, 300.png: original game style.
decompiled/images/901.png: Ribery identity only.

## Exact generation prompts

### 01-classic

Use case: stylized-concept. Asset type: proposed replacement head sprite for Sports Heads Football Championship, matching the supplied original roster. Images 1-4 are STYLE references, original tiny game head sprites; image 5 is IDENTITY reference only, the current overly realistic Franck Ribery head to replace. Generate ONE standalone Ribery HEAD ONLY on genuine transparent background, no labels or sheet. Match the ORIGINALS' charming low-resolution 2D pixel caricature, flat light peach skin, brown hair, simple black facial lines, large head, prominent ear, tiny neck taper, restrained brown shadow patches, no body, no shirt or red collar, no shoulders. Face in three-quarter view toward the RIGHT like references 1-4, head centered and fully visible with a small transparent margin. Recognizable Ribery: short dark brown cropped hair with high/receding hairline, long prominent nose, slightly asymmetrical mouth, subtle healed cheek scar represented by only one or two muted pixels, restrained dark stubble. Original 50x50-pixel logical grid, stepped pixel edges, simple small palette approximately 10-14 opaque colors, no soft gradient, no photographic texture, no smooth vector outlines, no detailed portrait rendering, no 3D, no lighting effects, no drop shadow, no text, no watermark. If output must be larger, enlarge the low-resolution pixel drawing with uniform crisp square pixels, so it reads clearly when displayed at 50x50. Preserve readability and similar roughly round head silhouette to the original roster. Variant A — closest roster match: understated neutral expression, tall forehead, large simple nose, compact dark hair cap, two-tone skin, minimal stubble pixels. Follow the original pixel sprite anatomy as closely as possible. It should look drawn by the same artist as images 1-4.

### 02-angular

Use case: stylized-concept. Asset type: proposed replacement head sprite for Sports Heads Football Championship, matching the supplied original roster. Images 1-4 are STYLE references, original tiny game head sprites; image 5 is IDENTITY reference only, the current overly realistic Franck Ribery head to replace. Generate ONE standalone Ribery HEAD ONLY on genuine transparent background, no labels or sheet. Match the ORIGINALS' charming low-resolution 2D pixel caricature, flat light peach skin, brown hair, simple black facial lines, large head, prominent ear, tiny neck taper, restrained brown shadow patches, no body, no shirt or red collar, no shoulders. Face in three-quarter view toward the RIGHT like references 1-4, head centered and fully visible with a small transparent margin. Recognizable Ribery: short dark brown cropped hair with high/receding hairline, long prominent nose, slightly asymmetrical mouth, subtle healed cheek scar represented by only one or two muted pixels, restrained dark stubble. Original 50x50-pixel logical grid, stepped pixel edges, simple small palette approximately 10-14 opaque colors, no soft gradient, no photographic texture, no smooth vector outlines, no detailed portrait rendering, no 3D, no lighting effects, no drop shadow, no text, no watermark. If output must be larger, enlarge the low-resolution pixel drawing with uniform crisp square pixels, so it reads clearly when displayed at 50x50. Preserve readability and similar roughly round head silhouette to the original roster. Variant B — angular caricature within the exact same original pixel-art family: longer pronounced crooked nose, angular cheek and jaw, slightly raised dark eyebrow, small crooked confident smirk, a few dark stubble pixels. Make the angular silhouette and expressive facial geometry visibly different from an understated classic face, while retaining the tiny sprite simplicity of images 1-4.

### 03-rounded

Use case: stylized-concept. Asset type: proposed replacement head sprite for Sports Heads Football Championship, matching the supplied original roster. Images 1-4 are STYLE references, original tiny game head sprites; image 5 is IDENTITY reference only, the current overly realistic Franck Ribery head to replace. Generate ONE standalone Ribery HEAD ONLY on genuine transparent background, no labels or sheet. Match the ORIGINALS' charming low-resolution 2D pixel caricature, flat light peach skin, brown hair, simple black facial lines, large head, prominent ear, tiny neck taper, restrained brown shadow patches, no body, no shirt or red collar, no shoulders. Face in three-quarter view toward the RIGHT like references 1-4, head centered and fully visible with a small transparent margin. Recognizable Ribery: short dark brown cropped hair with high/receding hairline, long prominent nose, slightly asymmetrical mouth, subtle healed cheek scar represented by only one or two muted pixels, restrained dark stubble. Original 50x50-pixel logical grid, stepped pixel edges, simple small palette approximately 10-14 opaque colors, no soft gradient, no photographic texture, no smooth vector outlines, no detailed portrait rendering, no 3D, no lighting effects, no drop shadow, no text, no watermark. If output must be larger, enlarge the low-resolution pixel drawing with uniform crisp square pixels, so it reads clearly when displayed at 50x50. Preserve readability and similar roughly round head silhouette to the original roster. Variant C — rounded cartoon within the exact same original pixel-art family: fuller rounded cheek and ear, softly rounded chin outlined by stepped pixels, larger simple eyes and a small friendly asymmetric grin, prominent Ribery nose and high hairline remain recognizable. A warmer, more playful facial caricature, as simple and low-resolution as images 1-4; no baby face, no anime.

