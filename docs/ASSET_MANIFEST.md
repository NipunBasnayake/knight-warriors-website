# Temporary Sample Image Manifest

These photos were found through web image research. The Pexels pages label the images as free / free to use; the Unsplash pages state that the images are free to use under the Unsplash License. Read the current licence terms before release and preserve creator attribution in the project. Do not use them to imply the pictured children, coaches or tournaments are Knight Warriors members or events.

**Implementation note:** The research/browser environment could display the image sources, but the local container did not have outbound DNS/network access to fetch the image binaries. Therefore the photos are provided here as verified page links and direct download URLs, not as already-downloaded local files. Codex should download the selected originals into `public/images/placeholders/` during implementation, create optimized local WebP derivatives, and keep this attribution file. Do not ship fragile third-party hotlinks as the final image strategy.

## Selected images

| File suggestion | Placement | Creator | Source page | Direct download URL |
|---|---|---|---|---|
| `stock-classroom-learning.jpg` | Hero secondary image / About section | Anastasia Shuraeva | [Pexels — Kids on Chess Lesson](https://www.pexels.com/photo/kids-on-chess-lesson-8465433/) | `https://images.pexels.com/photos/8465433/pexels-photo-8465433.jpeg?cs=srgb&dl=pexels-anastasia-shuraeva-8465433.jpg&fm=jpg` |
| `stock-students-coaching.jpg` | Hero main image / programmes / training album | Anastasia Shuraeva | [Pexels — A Boy and a Girl Playing Chess](https://www.pexels.com/photo/a-boy-and-a-girl-playing-chess-8466017/) | `https://images.pexels.com/photos/8466017/pexels-photo-8466017.jpeg?cs=srgb&dl=pexels-anastasia-shuraeva-8466017.jpg&fm=jpg` |
| `stock-tournament-action.jpg` | Events preview / achievements | Ruslan Alekso | [Pexels — Children Playing Chess in a Tournament Setting](https://www.pexels.com/photo/children-playing-chess-in-a-tournament-setting-28397727/) | `https://images.pexels.com/photos/28397727/pexels-photo-28397727.jpeg?cs=srgb&dl=pexels-oskelaq-28397727.jpg&fm=jpg` |
| `stock-tournament-overview.jpg` | Tournament gallery album | ÀniL | [Pexels — Overhead View of Kids Competing at Chess Tournament](https://www.pexels.com/photo/overhead-view-of-kids-competing-at-chess-tournament-29595922/) | `https://images.pexels.com/photos/29595922/pexels-photo-29595922.jpeg?cs=srgb&dl=pexels-anilknhk-29595922.jpg&fm=jpg` |
| `stock-chess-pieces-grey.jpg` | Chess detail / editorial background | Anastassia Anufrieva | [Unsplash — A close up of a set of chess pieces](https://unsplash.com/photos/a-close-up-of-a-set-of-chess-pieces-EHzVStpohCg) | `https://unsplash.com/photos/EHzVStpohCg/download?force=true` |
| `stock-chess-pieces-dark.jpg` | Dark chess detail / future training visual | Raúl Gómez | [Unsplash — Wooden chess pieces on board](https://unsplash.com/photos/a-close-up-of-a-chess-board-with-a-person-in-the-background-Qiy1jeG9m-o) | `https://unsplash.com/photos/Qiy1jeG9m-o/download?force=true` |

## Licence references

- Pexels licence: https://www.pexels.com/license/
- Unsplash licence: https://unsplash.com/license

The source pages displayed “Free” / “Free to use” for the selected items during research. Licence terms can change; review the current terms at download/use time.

## Required implementation labels

In the local seed content, each of these assets must include:

```json
{
  "isPlaceholder": true,
  "placeholderLabel": "STOCK PHOTO — REPLACE",
  "creator": "Creator name",
  "sourceUrl": "Original image page URL",
  "licenseName": "Pexels License or Unsplash License"
}
```

Do not remove the placeholder label until an authorized academy image replaces it.

## Replace with academy assets later

Recommended real assets to request from the academy:

- Approved academy-wide hero photograph (students in a real class or tournament).
- Hasantha Abeywardhana portrait.
- Nipun Basnayaka portrait.
- Real class activity photos from each branch.
- Real event/tournament photographs with dates and captions.
- Verified award/medal photographs and result evidence.
- Academy logo SVG or transparent PNG if available.

For photographs of minors, keep consent status and publication permission in the media metadata. Avoid public birth dates, personal contact details, addresses or other unnecessary identifying data.
