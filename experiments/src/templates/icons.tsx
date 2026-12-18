/** Icons, copied from the approved sample pages. */
const line = { fill: "none", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" } as const;

export const SearchIcon = ({ size }: { size: number }) => (
  <svg class="icon icon--search" width={size} height={size} viewBox="0 0 24 24" {...line}><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.4 15.4 20 20"></path></svg>
);

export const MenuIcon = () => (
  <svg class="icon icon--menu nav-toggle__open" width="24" height="24" viewBox="0 0 24 24" {...line}><path d="M4 7h16M4 12h16M4 17h16"></path></svg>
);

export const CloseIcon = () => (
  <svg class="icon icon--close nav-toggle__close" width="24" height="24" viewBox="0 0 24 24" {...line}><path d="M6 6l12 12M18 6 6 18"></path></svg>
);

export const ChevronDownIcon = () => (
  <svg class="icon icon--chevron-down" width="20" height="20" viewBox="0 0 24 24" {...line}><path d="m6 9 6 6 6-6"></path></svg>
);

export const MailIcon = () => (
  <svg class="icon icon--mail" width="18" height="18" viewBox="0 0 24 24" {...line}><rect x="3.5" y="5.5" width="17" height="13" rx="1.5"></rect><path d="m4 7 8 6 8-6"></path></svg>
);

export const FacebookIcon = () => (
  <svg class="icon icon--facebook" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.4 20.5v-7.2h2.4l.4-2.8h-2.8V8.7c0-.8.3-1.4 1.4-1.4h1.5V4.8c-.3 0-1.2-.1-2.2-.1-2.1 0-3.6 1.3-3.6 3.7v2.1H8.2v2.8h2.3v7.2Z"></path></svg>
);

export const InstagramIcon = () => (
  <svg class="icon icon--instagram" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" stroke-width="1.6"></rect><circle cx="12" cy="12" r="3.7" fill="none" stroke="currentColor" stroke-width="1.6"></circle><circle cx="16.7" cy="7.3" r="1.1" fill="currentColor"></circle></svg>
);

export const LinkedInIcon = () => (
  <svg class="icon icon--linkedin" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"></rect><path d="M8.2 10.6V16M8.2 7.7v.1M11.6 16v-5.4m0 2.6c0-1.6.9-2.6 2.2-2.6s2.1.9 2.1 2.6V16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg>
);

export const PinterestIcon = () => (
  <svg class="icon icon--pinterest" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.3" fill="none" stroke="currentColor" stroke-width="1.6"></circle><path d="M10.9 11.2c-.4-2 .7-3.4 2.4-3.4 1.9 0 2.9 1.3 2.6 3.1-.3 1.9-1.4 2.8-2.6 2.8-.8 0-1.3-.5-1.4-1.1m.2.3-1.6 6.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg>
);
