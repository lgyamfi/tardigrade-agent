// Minimal monochrome glyphs, currentColor, drawn to sit together as one
// cohesive set — a queue, a cloud, a wheel, a gauge, a grid, a gear, a
// flask, a terminal. Not brand marks; a consistent house style instead.
export const SCHEDULER_ICONS: Record<string, { vb: string; body: string }> = {
  slurm: {
    vb: "0 0 24 24",
    body:
      '<rect x="3" y="6" width="18" height="3" rx="1"/><rect x="3" y="10.5" width="13" height="3" rx="1" opacity="0.75"/><rect x="3" y="15" width="8" height="3" rx="1" opacity="0.5"/>',
  },
  "aws-batch": {
    vb: "0 0 24 24",
    body:
      '<path d="M6.5 16.5a4.5 4.5 0 01-.4-8.98A5.5 5.5 0 0116.9 6.1 4.5 4.5 0 0117 16.5H6.5z" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="9" y="10" width="2.4" height="2.4" rx="0.4"/><rect x="12.3" y="10" width="2.4" height="2.4" rx="0.4" opacity="0.6"/>',
  },
  kubernetes: {
    vb: "0 0 24 24",
    body:
      '<path d="M12 2.4l1.8 1 6.3 3.7.8 2-1.7 8-1.6 1.5-6.1 2.3-1-.1-6.5-2.4-1.5-1.5-1.6-8 .8-2 6.3-3.6z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="2.6"/>',
  },
  lsf: {
    vb: "0 0 24 24",
    body:
      '<rect x="4" y="13" width="3" height="7" rx="0.8"/><rect x="10.5" y="8" width="3" height="12" rx="0.8" opacity="0.75"/><rect x="17" y="4" width="3" height="16" rx="0.8" opacity="0.5"/>',
  },
  sge: {
    vb: "0 0 24 24",
    body:
      '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1" opacity="0.7"/><rect x="3.5" y="13.5" width="7" height="7" rx="1" opacity="0.7"/><rect x="13.5" y="13.5" width="7" height="7" rx="1" opacity="0.45"/>',
  },
  pbs: {
    vb: "0 0 24 24",
    body:
      '<path d="M12 2a1.6 1.6 0 011.6 1.4l.16 1.3c.5.16.98.38 1.42.66l1.2-.65a1.6 1.6 0 011.98.34l1.6 1.9c.42.5.42 1.24 0 1.74l-.86 1c.1.5.15 1.02.15 1.56s-.05 1.06-.15 1.56l.86 1c.42.5.42 1.24 0 1.74l-1.6 1.9a1.6 1.6 0 01-1.98.34l-1.2-.65c-.44.28-.92.5-1.42.66l-.16 1.3A1.6 1.6 0 0112 22a1.6 1.6 0 01-1.6-1.4l-.16-1.3a6.8 6.8 0 01-1.42-.66l-1.2.65a1.6 1.6 0 01-1.98-.34l-1.6-1.9a1.34 1.34 0 010-1.74l.86-1A6.7 6.7 0 014 12.5c0-.54.05-1.06.15-1.56l-.86-1a1.34 1.34 0 010-1.74l1.6-1.9a1.6 1.6 0 011.98-.34l1.2.65c.44-.28.92-.5 1.42-.66l.16-1.3A1.6 1.6 0 0112 2z" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="12" cy="12.5" r="3"/>',
  },
  "google-life-sciences": {
    vb: "0 0 24 24",
    body:
      '<path d="M6.5 15.5a4 4 0 01-.3-7.98A5 5 0 0116.3 6a4 4 0 01.7 7.94v1.56z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10.5 13v4.2c0 .9.66 1.6 1.5 1.6s1.5-.7 1.5-1.6V13" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M9.3 13h5.4" stroke="currentColor" stroke-width="1.5"/>',
  },
  local: {
    vb: "0 0 24 24",
    body:
      '<rect x="3" y="5" width="18" height="12" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7.5 9.5l2.3 2.3-2.3 2.3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.5 14h4" stroke="currentColor" stroke-width="1.5"/><path d="M2 19.5h20" stroke="currentColor" stroke-width="1.5"/>',
  },
};
