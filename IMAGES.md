# Where each photo came from

`1`, `2`, `3` = the same personality. `lookalike` = the same face prompt run in a **new chat with no image attached**, so it matches
the description but not the face. Kaveri, Tunde, Harbans and Fumiko use ChatGPT lookalikes
(remade Dec 25, because Gemini's text-only faces came out too close to the real ones).
Simran and Ciarán still use Gemini lookalikes.
Photo 1 and the lookalike are both plain grey studio portraits, so the background alone
doesn't give the lookalike away.

| Personality | 1 | 2 | 3 | lookalike |
|---|---|---|---|---|
| Kaveri | Gemini master face | Gemini kitchen scene, same chat | ChatGPT flower market, sheet attached | ChatGPT, no image |
| Tunde | Gemini master face | ChatGPT Lagos street food, sheet attached | Gemini beach scene, same chat | ChatGPT, no image |
| Harbans | Gemini master face | ChatGPT village courtyard, sheet attached | Gemini park scene, same chat | ChatGPT, no image |
| Fumiko | Gemini master face | ChatGPT Osaka market, sheet attached | Gemini kitchen scene, same chat | ChatGPT, no image |
| Simran | Gemini master face | ChatGPT Amritsar dhaba, sheet attached | Gemini yoga studio, same chat | Gemini, no image |
| Ciarán | Gemini master face | ChatGPT Cork cliff walk, sheet attached | Gemini coffee roastery, same chat | Gemini, no image |

Made on Dec 21 and Dec 23, 2026, in Gemini (Pro plan) and ChatGPT (free plan).
Photos are screen captures of each tool's image viewer, cropped to the face by
`tools/prep_images.py`, which also cuts off Gemini's corner sparkle mark.

To swap a photo: save it as `raw/<name>/<1|2|3|lookalike>.png`, then
`python tools/prep_images.py raw/<name> images/<name>`.
