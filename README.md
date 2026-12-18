# Evoltrix Labs · Motion study

[Watch the scroll preview](https://github.com/gabrielolarinre74-pixel/evoltrix-labs-motion/releases/download/v1.0.0/Evoltrix-scroll.mp4) · [Download the interactive site](https://github.com/gabrielolarinre74-pixel/evoltrix-labs-motion/releases/download/v1.0.0/Evoltrix-Motion.html) · [Mobile preview](previews/mobile.jpg)

![Opening scene for the Evoltrix Labs motion concept](previews/home.jpg)

This independent design study explores how an image can carry a visitor from a studio introduction into a product. Scroll down to frame the landscape in a phone, then continue to the architecture and running studies. Reverse the scroll to step back through the same sequence. The arrows on the opening scene change the first project.

## Explore

- **Ridgeline** previews a trail and lets you save a sample route for the duration of the demo.
- **Forma** pairs architectural imagery with specifications and materials.
- **Relay** adjusts a training session to the time available.

![Ridgeline mobile concept](previews/trail.jpg)

The demo also covers services, the studio process, client links, a careers directory and privacy. Submissions are simulated. The forms never send messages or upload files. Please use fictional details.

## Motion and accessibility

Native scrolling drives a sticky viewport. A single animation frame reads progress and updates the mask, image positions and project descriptions. There are no wheel or touch overrides. The Work link, project controls and section links let visitors move directly to the content.

The reduced-motion layout and small viewports use a vertical project list. Use your operating system's reduced-motion preference to try it.

## Run the project

Download the HTML release and open it in a browser for a self-contained preview. To edit the source, use a modern Node.js release with npm.

```sh
npm ci
npm run dev
```

`npm run build` type-checks the project and creates a static site in `dist`. Run `npm run preview` to serve the build. Run `npm run standalone` for the single-file version with bundled images and fonts.

## Credits and scope

The content draws on the public [Evoltrix Labs](https://www.evoltrixlabs.com/), [Careers](https://www.evoltrixlabs.com/careers) and [Privacy](https://www.evoltrixlabs.com/privacy) pages. This is an unofficial frontend concept. The three product examples are fictional, the scenes are AI-generated and the people are illustrative. Client names reflect the source site and have not been independently verified. All names and marks belong to their respective owners.

Built with React, TypeScript, Vite, Ant Design and Lucide. DM Sans and Instrument Serif are bundled under the SIL Open Font License. The service icons and site mark are custom SVGs.
