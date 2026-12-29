# Long Link Testing Remotion replica

This project recreates the supplied 8-second, 1920x1080 reference clip as a Remotion composition. The visual scene is rebuilt with React, CSS and SVG. The supplied reference audio is kept as `public/audio.m4a` so the narration timing remains aligned without embedding the signed COS URL.

## Reference analysis

- 8.00 seconds, 30fps, 1920x1080, H.264 video with 44.1kHz stereo AAC.
- 0.0-1.9s uses a pale paper-like background with blurred metallic gears and hands, a large serif Chinese title, and a red italic English subtitle.
- 1.9-2.5s transitions into the score card with a centered dotted rule.
- The score card reveals `Kimi K3`, `Fable 5`, and `GPT-5.6Sol` row by row.
- The yellow highlight sweeps across the `42.0` and `35.0` cells around 3.2-3.8s.
- Bottom captions follow the source narration with four changes at approximately 1.9s, 3.0s, 5.4s, and 6.0s.

## Commands

```bash
npm install
npm run start
npm run render
npm run still
```

The rendered MP4 is written to `out/long-link-replica.mp4`.
