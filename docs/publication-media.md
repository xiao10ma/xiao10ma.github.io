# Publication previews

The homepage uses `_includes/publication-media.html`, with assets and pipeline
overlays configured in `_data/publication_media.yml`. The publication links and
text remain in `_pages/about.md`.

## Video sources

The local previews below were extracted from the corresponding public project
demonstrations. Time ranges refer to those source files; playback speed is unchanged
(including any speed-up already present in the published demonstration).

| Preview | Source clip | Source time |
| --- | --- | --- |
| `fdm.mp4` | [Project video](https://logosintelligencelab.github.io/FDM/assets/hero/rollouts.mp4) | 8–24 s |
| `tacpac.mp4` | [Project video](https://logosintelligencelab.github.io/TacPAC/assets/videos/charger_plug__tacpac__success.mp4) | 26–42 s |
| `n0-twam.mp4` | [Project video](https://research.neoteai.com/assets/n0-twam-demo.mp4) | 198–210 s |
| `n0-foundation.mp4` | [Project video](https://research.neoteai.com/assets/n0-foundation-demo.mp4) | 44–56 s |
| `mola.mp4` | [Project video](https://logosintelligencelab.github.io/MoLA/video_realworld/20260512_155544.mp4) | 9–16 s |
| `driveweaver.mp4` | [Official demo linked from the repository](https://www.youtube.com/watch?v=tNcwNxUjzWE) | 42–48 s |
| `beziergs.mp4` | [Official demo linked from the repository](https://www.youtube.com/watch?v=lSMn9V2rBLc) | 18–26 s |
| `prophrl.mp4` | [Project video](https://logosintelligencelab.github.io/ProphRL/assets/videos/rl_behavior/episode_000015_ppt.mp4) | 0–2.93333 s |

Each preview uses H.264, YUV420p, 640 × 360 pixels, 20 fps, CRF 25–27, no audio,
and MP4 fast start. To replace one, update its `video` path in the YAML data.
A frame from each clip is used as its matching loading/error poster, avoiding
a change in framing when playback starts. Original pipeline images remain in
`images/pipeline/`.

The following source crops remove presentation margins and focus on the relevant
demonstration. Coordinates refer to the source file before resizing:

| Preview | Crop (`width:height:x:y`) | Content |
| --- | --- | --- |
| FDM | `640:360:0:60` | Drawer interaction |
| ProphRL | `640:360:0:108` | Bowl manipulation |
| MoLA | `592:334:32:414` | Left demonstration: bowl into the box |
| DriveWeaver | `416:234:432:414` | Bottom-middle panel: DriveWeaver (Ours) |
| BézierGS | `640:360:244:0` | RGB and depth views |

Example conversion (use the desired start time, duration, and crop):

```sh
ffmpeg -ss 8 -i source.mp4 -t 16 -an \
  -vf 'crop=640:360:0:60,scale=640:360,setsar=1,fps=20' -c:v libx264 -preset slow -crf 25 \
  -pix_fmt yuv420p -movflags +faststart images/previews/fdm.mp4
```

## Pipeline animations

Metis retains its original pipeline image. An SVG overlay highlights its input
encoders, masked asymmetric attention, and expert outputs in three stages,
tracing existing input/output arrows. This is an explanatory diagram animation,
not experimental rollout footage. Coordinates use the entry's `viewbox` space.
Each stage occupies two seconds of a six-second loop.

To replace a pipeline animation with a project video, add `video` to its entry;
the include automatically prefers video over the `stages` overlay.

## Playback

`assets/js/publication-media.js` loads a video only when its card enters the
viewport, loops it silently, and pauses previews offscreen or in a hidden tab.
Previews loop automatically without playback controls, like GIFs. On desktop,
hovering (or focusing a link with the keyboard) pauses playback and shows the
original pipeline image configured by `pipeline`. Moving away resumes playback.
Metis hides its animated overlay while hovered. Clicking any preview navigates
to its arXiv abstract page. Touch devices keep looping and navigate on a tap. System
reduced-motion preferences, disabled JavaScript, and video loading failures show
the matching still image. All thumbnail frames use the same 16:9 ratio; desktop
rows align image and text at the top, and mobile cards place the image first. Styles are scoped under `.publication-media` in
`assets/css/main.scss`.
