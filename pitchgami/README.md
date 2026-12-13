# Pitchgami — Football, unfolded.

A standalone site for Pitchgami, the AI video venture by NTHFOLD. The design is Japanese in style: washi paper, sumi ink, a vermilion seal and vertical type, with football scenes built from layered cut paper.

## Run

```
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

## Configure

Copy `.env.example` to `.env`:

- `VITE_NTHFOLD_URL`: the parent company link. Defaults to https://nthfold.in.
- `VITE_PITCHGAMI_YOUTUBE`, `_INSTAGRAM`, `_X`, `_TIKTOK`: channel links. YouTube and Instagram default to @pitchgami; X and TikTok appear only when set.

The gallery has two parts. **Latest videos** updates itself from the YouTube channel feed (`api/latest-videos.js`, cached for 10 minutes). **From Instagram** is a hand-picked list in `src/lib/posts.ts`; add new post codes there.

## Deploy to pitchgami.nthfold.in

Deploy this folder as its own project (for example on Vercel or Netlify, with the root directory set to `pitchgami`). Then add a CNAME record for `pitchgami` on nthfold.in that points to the host. You don't need to buy a new domain.
