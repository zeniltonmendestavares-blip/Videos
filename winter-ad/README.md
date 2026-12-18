# PRÁTIKO Winter Ad

A 22-second vertical Remotion composition for the PRÁTIKO winter coat campaign.

## Cloud rendering

The GitHub Actions workflow `.github/workflows/render-pratiko-winter-ad.yml` downloads the two generated Leonardo AI clips, installs Remotion dependencies, renders `out/pratiko-winter-ad.mp4`, and uploads it as the `pratiko-winter-ad-mp4` workflow artifact.

The workflow can be started from the GitHub Actions tab with **Run workflow**, and also runs on updates to this project folder.
