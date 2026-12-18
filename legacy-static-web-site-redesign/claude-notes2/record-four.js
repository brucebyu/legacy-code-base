const fs=require('fs');const f=process.argv[2];let h=fs.readFileSync(f,'utf8');
const R=(a,b)=>{const n=h.split(a).length-1;if(n!==1){console.error('count '+n+' for: '+a.slice(0,90));process.exit(1)}h=h.replace(a,()=>b)};
// 1 decisions table
R('<tr><td>Static hosting product</td><td><strong>Workers with static files recommended</strong> over Cloudflare Pages: 100,000 files per project on the $5 Workers Paid plan (section 7.2). <strong>Open:</strong> your choice.</td></tr>',
'<tr><td>Static hosting product</td><td><strong>Cloudflare Pages</strong> (decided 2026-12-16), one project per language: <strong>20,000 files each</strong> on the free plan. If a project nears 20,000, it moves to Workers with static files (100,000 on the $5 Workers Paid plan); the files stay the same (section 7.2).</td></tr><tr><td>News publishing</td><td><strong>Published automatically from a list of trusted sources</strong> (decided 2026-12-16); items from other sources wait in the News inbox for your approval. Either way news goes live at the next build (sections 6.4, 11.2).</td></tr>');
R('so users can sync all their devices and get favourites back after losing or clearing a device. English site only. <strong>Phase 2</strong> (decided 2026-12-16).',
'so users can sync all their devices and get favourites back after losing or clearing a device. Built with a <strong>login library that stores everything in D1</strong> (Better Auth is one), not a hosted service (decided 2026-12-16). English site only. <strong>Phase 2</strong> (decided 2026-12-16).');
R('They save and share with WeChat and their own tools; the site helps with Copy link and a share poster.</td></tr>',
'They save and share with WeChat and their own tools; the site helps with Copy link and a share poster. <strong>Chinese submissions</strong> are held for discussion in phase 2.</td></tr>');
// 2 figure 3.1
R('You add and edit in the admin app and approve news and submissions there;','You add and edit in the admin app and approve submissions there, and news from sources not on the trusted list; news from trusted sources is published automatically;');
R('>Daily build</text>','>Site build</text>');
// 3 B2 condition
R('pages × languages pass 100,000 files per project,','pages × languages pass the file limit per project (20,000 on Pages),');
// 4 section 6.4
R('Safer middle way: publish automatically only from a list of trusted sources; everything else goes to the News inbox.</li></ul>',
'Safer middle way: publish automatically only from a list of trusted sources; everything else goes to the News inbox.</li></ul>\n<p><strong>Decided 2026-12-16: publish automatically from trusted sources.</strong> Each source in the admin is marked trusted or not. Items from trusted sources go live at the next build (every 3 hours, or Build now); the rest wait in the News inbox. A <strong>Hide</strong> button in the admin takes a published item down at the next build.</p>');
// 5 section 7.2
R('<li><strong>Recommended: host both sites as Workers with static files</strong> (same plain files, free and unlimited to serve). The limit is per project, so per language: 100,000 for <code>yuveganlife.com</code> and another 100,000 for <code>zh.yuveganlife.com</code>. With images in R2, each language can grow to nearly 100,000 pages, about 25 times today\'s 3,500. If a project still nears its limit, a page kind (for example products) can move to its own project by subdomain or route.</li></ul>',
'<li><strong>Decided 2026-12-16: host both sites on Cloudflare Pages</strong> (plain files, free and unlimited to serve). The limit is per project, so per language: 20,000 files for <code>yuveganlife.com</code> and another 20,000 for <code>zh.yuveganlife.com</code>. With images in R2, each language has room for about 5 times today\'s 3,500 pages.</li><li><strong>If a project nears 20,000 files:</strong> move it to Workers with static files (100,000 files on Workers Paid, $5/month; the same files, only the deploy command changes), or move a page kind (for example products) to its own project by subdomain or route.</li><li>Considered: Workers with static files from the start (recommended at the time for the 100,000 limit on the $5 plan).</li></ul>');
// 6 section 11.2
R('<li><strong>Sources</strong> in the admin: news sites\' RSS feeds, Google Alerts as RSS, company blogs.','<li><strong>Sources</strong> in the admin: news sites\' RSS feeds, Google Alerts as RSS, company blogs, each marked <strong>trusted</strong> or not.');
R('<li><strong>You approve</strong>, and it appears on every linked page (company news, country news, city group news) with the next daily build.</li>',
'<li><strong>Trusted sources publish automatically</strong> (decided 2026-12-16); items from other sources wait for <strong>you to approve</strong> them. Either way the item appears on every linked page (company news, country news, city group news) with the next build (every 3 hours). <strong>Hide</strong> takes a published item down.</li>');
// 7 section 12.3
R('<li>Built with either:<ul><li>a login library that stores everything in D1 (Better Auth is one): free, data stays yours and exportable, you keep it updated (fits the plan best); or</li><li>a hosted service (Clerk, Auth0): they handle security, but the user list sits with them and costs grow past the free tier.</li></ul></li>',
'<li><strong>Decided 2026-12-16: a login library that stores everything in D1</strong> (Better Auth is one): free, data stays yours and exportable, you keep it updated.</li><li>Considered: a hosted service (Clerk, Auth0): they handle security, but the user list sits with them and costs grow past the free tier.</li>');
R('<p><strong>Chinese site:</strong> no login, as agreed.','<p><strong>Chinese site:</strong> no login, as agreed. Chinese submissions are held for discussion in phase 2.');
// 8 section 13
R('<td>English and Chinese pages</td><td>Static files, rebuilt daily</td>','<td>English and Chinese pages</td><td>Static files on Cloudflare Pages, rebuilt every 3 hours</td>');
R('<td>Daily build and backups</td><td>GitHub Actions</td>','<td>Builds every 3 hours, nightly backups</td><td>GitHub Actions</td>');
R('100,000 static files per Workers project.','100,000 static files per Workers project (only if a site moves from Pages to Workers; Pages stays at 20,000 files per project).');
// 9 phases
R('news on company, country and city pages and on the news pages; Approve starts a build.</li>','news on company, country and city pages and on the news pages; trusted sources publish automatically, the rest wait for approval in the News inbox; Hide for published items.</li>');
R('submission form (pre-moderated).</li>','submission form (pre-moderated, English site).</li>');
R('<li><strong>Login and favourites sync</strong> (email code + Google, master copy in D1).</li>','<li><strong>Login and favourites sync</strong> (email code + Google, a login library, master copy in D1).</li><li>Discuss <strong>Chinese submissions</strong>.</li>');
// 10 history
R('<tr><td>Cloudflare Pages for the static sites</td><td>Workers with static files (recommended)</td><td>100,000 files per project on the $5 plan; Pages needs a website plan (Pro or higher) for 100,000</td></tr>',
'<tr><td>Workers with static files for the sites (recommended for 100,000 files on the $5 plan)</td><td>Cloudflare Pages (decided 2026-12-16)</td><td>Your choice; 20,000 files per project covers today\'s 3,500 pages per language with room to grow; Workers stays the way out (same files)</td></tr><tr><td>Approve every news item in the News inbox</td><td>Publish automatically from trusted sources (decided)</td><td>News goes live at the next build without waiting for you; other sources still need approval; Hide for mistakes</td></tr><tr><td>Login library or hosted login service</td><td>Login library in D1 (decided, phase 2)</td><td>Free; the user list stays yours and can be exported</td></tr>');
// 11 open questions
R('<li><strong>Static hosting product:</strong> Workers with static files (recommended) or Cloudflare Pages? (7.2)</li><li><strong>Publishing mode:</strong> approve every news item, or publish automatically from trusted sources? (6.4)</li>','');
R(/<li><strong>Login build:<\/strong>.*?<\/li>/.exec(h)[0],'<li><strong>Email service (phase 2):</strong> which service sends the login codes (Resend, Postmark, Amazon SES)?</li>');
R('<li><strong>Chinese submissions:</strong> may Chinese readers send entries through the submit form (no login needed)?</li>','<li><strong>Chinese submissions (held for phase 2):</strong> may Chinese readers send entries through the submit form (no login needed)?</li>');
R('(only matters if staying on Pages)','(matters now that the sites stay on Pages; 8 builds a day is about 240 a month per project, under the 500 limit either way)');
fs.writeFileSync(f,h);console.log('ok');
