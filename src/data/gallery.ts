// ─────────────────────────────────────────────────────────────
// GALLERY. Put photos in public/images/gallery/ and add a line.
// album: "In the lab" or "Lab life" (outings, conferences, celebrations)
// Videos: put the .mp4 in public/videos/ and a still from it in
// public/images/gallery/, then add  video: "/videos/name.mp4"  to the line.
// Keep clips short and small (720p, a few MB at most).
// ─────────────────────────────────────────────────────────────

export const gallery: { src: string; caption: string; album: string; video?: string }[] = [
  { src: "/images/gallery/fluorescence-section.jpg", caption: "Fluorescence imaging of a brain section", album: "In the lab" },
  { src: "/images/gallery/fluorescence-scan-whole.jpg", caption: "Fluorescence scan of a full brain section", album: "In the lab" },
  { src: "/images/gallery/fluorescence-scan-hemisphere.jpg", caption: "Fluorescence scan of a brain hemisphere", album: "In the lab" },
  { src: "/images/gallery/coronal-section.jpg", caption: "A coronal rat brain section", album: "In the lab" },
  { src: "/images/gallery/microscope.jpg", caption: "Slide scanning on the microscope", album: "In the lab" },
  { src: "/images/gallery/stained-slides.jpg", caption: "Stained slides, ready for imaging", album: "In the lab" },
  { src: "/images/gallery/brain-sections-screen.jpg", caption: "Reviewing serial brain sections", album: "In the lab" },
  { src: "/images/gallery/brain-section-scope.jpg", caption: "Brain section under the scope", album: "In the lab" },
  { src: "/images/gallery/cryostat.jpg", caption: "Sectioning tissue on the cryostat", album: "In the lab" },
  { src: "/images/gallery/western-blot.jpg", caption: "Western blot analysis", album: "In the lab" },
  { src: "/images/gallery/gel-tank.jpg", caption: "Running a gel", album: "In the lab" },
  { src: "/images/gallery/sample-box.jpg", caption: "Samples, labelled and stored", album: "In the lab" },
  { src: "/images/gallery/lab-space.jpg", caption: "Our lab space at Western", album: "In the lab" },
  // ── Videos (Apr 2026 shoot; clips with no animals, cage cards or room info) ──
  { src: "/images/gallery/bmrf-hakan-facility.jpg", video: "/videos/bmrf-hakan-facility.mp4", caption: "Dr. Khokhar in the research facility, April 2026", album: "In the lab" },
  { src: "/images/gallery/bmrf-corridor-walk.jpg", video: "/videos/bmrf-corridor-walk.mp4", caption: "Dr. Khokhar and Dr. Kayir on a facility walk-through", album: "In the lab" },
  { src: "/images/gallery/bmrf-hakan-talk.jpg", video: "/videos/bmrf-hakan-talk.mp4", caption: "Dr. Khokhar on set for the lab's video shoot, April 2026", album: "In the lab" },
  // ── Fixed clips from the USB (Nov 24). Left out: clips 22 and 25 (cage racks), 18 (sideways),
  //    and clip 12 after 25 s (an animal is visible in the chamber) ──
  { src: "/images/gallery/lab-vapour-tank.jpg", video: "/videos/lab-vapour-tank.mp4", caption: "A vapour tank on the exposure rig", album: "In the lab" },
  { src: "/images/gallery/lab-tank-assembly.jpg", video: "/videos/lab-tank-assembly.mp4", caption: "Putting a vapour tank together", album: "In the lab" },
  { src: "/images/gallery/lab-chambers.jpg", video: "/videos/lab-chambers.mp4", caption: "Inside the vapour exposure chambers", album: "In the lab" },
  { src: "/images/gallery/lab-hakan-setup.jpg", video: "/videos/lab-hakan-setup.mp4", caption: "Dr. Kayir setting up the chamber boxes", album: "In the lab" },
  { src: "/images/gallery/lab-data-capture.jpg", video: "/videos/lab-data-capture.mp4", caption: "Recording a session on the acquisition software", album: "In the lab" },
  { src: "/images/gallery/lab-khokhar-monitor.jpg", video: "/videos/lab-khokhar-monitor.mp4", caption: "Watching the data come in", album: "In the lab" },
  { src: "/images/gallery/lab-monitoring.jpg", video: "/videos/lab-monitoring.mp4", caption: "Keeping an eye on a live session", album: "In the lab" },
  { src: "/images/gallery/lab-watching.jpg", video: "/videos/lab-watching.mp4", caption: "Suited up in the research facility", album: "In the lab" },
  // ── Lab life (from #lab-outings on Slack) ──
  // From Rosa Cha on Slack, Nov 24 (a third photo, of a rat meme on a phone, left out: no animals)
  { src: "/images/gallery/lab-run.jpg", caption: "A 5 km lab run", album: "Lab life" },
  { src: "/images/gallery/lab-coat-thank-you.jpg", caption: "A hand-drawn Khokhar Lab coat, made as a thank-you gift", album: "Lab life" },
  { src: "/images/gallery/sushi-night-2026.jpg", caption: "Sushi night, November 2026", album: "Lab life" },
  { src: "/images/gallery/sushi-night-2026-b.jpg", caption: "Sushi night, November 2026", album: "Lab life" },
  { src: "/images/gallery/night-out-2026.jpg", caption: "A lab night out, June 2026", album: "Lab life" },
  { src: "/images/gallery/night-out-2026-b.jpg", caption: "A lab night out, June 2026", album: "Lab life" },
  { src: "/images/gallery/pub-night-2026.jpg", caption: "Pub night, June 2026", album: "Lab life" },
  { src: "/images/gallery/open-mic.jpg", caption: "Open mic night", album: "Lab life" },
  { src: "/images/gallery/open-mic-b.jpg", caption: "Open mic night", album: "Lab life" },
  { src: "/images/gallery/sugar-bush-group.jpg", caption: "Kinsmen Fanshawe Sugar Bush", album: "Lab life" },
  { src: "/images/gallery/sugar-bush-wagon.jpg", caption: "Wagon ride at the sugar bush", album: "Lab life" },
  { src: "/images/gallery/sugar-bush-trail.jpg", caption: "Out on the trails", album: "Lab life" },
  { src: "/images/gallery/mountain-hike.jpg", caption: "Hiking with a view", album: "Lab life" },
  { src: "/images/gallery/street-festival.jpg", caption: "Exploring a street festival", album: "Lab life" },
  { src: "/images/gallery/patio-lunch.jpg", caption: "Lunch on the patio", album: "Lab life" },
  { src: "/images/gallery/patio-lunch-b.jpg", caption: "Lunch on the patio", album: "Lab life" },
  { src: "/images/gallery/lab-dinner.jpg", caption: "Lab dinner", album: "Lab life" },
  { src: "/images/gallery/lab-dinner-2024.jpg", caption: "Lab dinner, April 2024", album: "Lab life" },
  { src: "/images/gallery/picnic-lunch.jpg", caption: "Lab lunch", album: "Lab life" },
  { src: "/images/gallery/lab-lunch-2024.jpg", caption: "Lab lunch, May 2024", album: "Lab life" },
  { src: "/images/gallery/coffee-break.jpg", caption: "Coffee break with the lab", album: "Lab life" },
  { src: "/images/gallery/lab-coat-art.jpg", caption: "A Khokhar Lab coat, decorated by the lab", album: "Lab life" },
  { src: "/images/gallery/lab-coat-worn.jpg", caption: "Wearing the decorated Khokhar Lab coat", album: "Lab life" },
];

// ─────────────────────────────────────────────────────────────
// POSTS FROM X (@JKhokharLab). Paste the link to any post you want
// to show on the home and news pages, e.g.
//   "https://x.com/JKhokharLab/status/1234567890",
// Leave the list empty to show a simple "Follow us" card instead.
// ─────────────────────────────────────────────────────────────
export const featuredPosts: string[] = [];
