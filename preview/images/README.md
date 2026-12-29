# Website images

Upload image files into this folder (`preview/images/`) on the `main` branch.
Use these exact lowercase filenames, including the extension:

| Filename | Website location |
| --- | --- |
| `o-meni.jpg` | O meni |
| `drustvene-igre.jpg` | Edukativna radionica povijesnih društvenih igara |
| `prezentacije.jpg` | Gostujuće prezentacije |
| `manifestacije.jpg` | Sudjelovanje na povijesnim manifestacijama |
| `macevanje.jpg` | Privatni trening mačevanja |
| `naljepnice.jpg` | Naljepnice |
| `logo.png` | Header logo (optional) |

Photos must be JPEG files saved with the `.jpg` extension. Use PNG for the logo.
Converting an image to JPEG is different from renaming a PNG or HEIC file.

## Upload

1. Open https://github.com/viteskaposla/viteskaposla.github.io/upload/main/preview/images
2. Add the image files using the exact names above.
3. Commit the upload to `main`. GitHub Pages will deploy the images automatically.

You can upload any number of the mapped files at once. The existing placeholders
remain visible for files that have not been uploaded or cannot be loaded.

## Full-size photos

The page displays each photo in its existing preview frame. Clicking a photo opens
that same uploaded file in a new browser tab, at its original resolution and without
the page's preview crop. No separate thumbnail or full-size copy is required.
The logo is displayed in the header and is not part of the clickable photo gallery.

To replace a photo later, replace the file under the same name and commit the change.
If the website is moved out of `preview/`, keep this `images/` folder next to its
`index.html` so the relative paths continue to work.
