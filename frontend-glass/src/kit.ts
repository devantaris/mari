// The design kit's behaviour (public/assets): nav sheet, tabs, the hero's entrance, hovers, effect
// grounds, moments and diagrams. Each script reads the DOM once when it starts, so it loads after
// React's first commit, once, in the order the kit asks for.
const SCRIPTS = [
  '/assets/system.js',
  '/assets/motion/motion.js',
  '/assets/layout/layout.js',
  '/assets/diagrams/mount.js',
];

let started = false;

export function loadKit() {
  if (started) return;
  started = true;
  for (const src of SCRIPTS) {
    const s = document.createElement('script');
    s.type = 'module';
    s.src = src;
    document.body.appendChild(s);
  }
}
