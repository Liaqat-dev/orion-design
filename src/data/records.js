// Sample records. Harbor Lane Freight and every *.example address are invented.
export const Q = 'harborlane.example';
export const TODAY = '24 Dec 2026';

// ---- reports (leaks, markets, forums, news)
export const REPORTS = {
  leak1: { group: 'Leak', tags: ['Leak', 'Databases', 'Logistics'], title: 'Harbor Lane Freight customer database, 214,000 rows', text: 'Shipping customers and staff of harborlane.example. Columns listed by the seller: full name, work email, phone, delivery address, hashed password.', addr: 'http://k7zq4v…m2ad.onion/thread/88214', date: '18 Dec 2026', net: 'Onion', status: 'Active' },
  leak2: { group: 'Leak', tags: ['Leak', 'Ransomware'], title: 'Harbor Lane Freight added to a victim list', text: 'The group says it holds 61 GB of invoices, payroll and customs papers, and gives the company nine days to reply.', addr: 'http://r4nsq…x9dy.onion/post/harborlane', date: '11 Dec 2026', net: 'Onion', status: 'Idle' },
  leak3: { group: 'Leak', tags: ['Leak', 'Combo list'], title: 'Portal accounts, transport and customs', text: 'Email and password pairs from several transport portals. 318 lines end in harborlane.example.', addr: 'http://k7zq4v…m2ad.onion/thread/87950', date: '4 Dec 2026', net: 'Onion', status: 'Idle' },
  leak4: { group: 'Leak', tags: ['Leak', 'Documents'], title: 'Payroll file, February to October', text: 'Second batch from the same group. Names, bank references and salary bands for about 900 staff.', addr: 'http://r4nsq…x9dy.onion/post/harborlane-2', date: '12 Dec 2026', net: 'Onion', status: 'Active' },
  leak5: { group: 'Leak', tags: ['Leak', 'Documents'], title: 'Customs forms, Rotterdam office', text: 'Scanned forms with sender and receiver names. The folder name mentions harborlane.example.', addr: 'http://d0cs7…p2ma.i2p/f/2281', date: '10 Dec 2026', net: 'I2P', status: 'Idle' },
  leak6: { group: 'Leak', tags: ['Leak', 'Databases'], title: 'Driver contact list, 1,900 rows', text: 'Names, mobile numbers and depot codes. No passwords in the sample.', addr: 'http://k7zq4v…m2ad.onion/thread/87411', date: '2 Dec 2026', net: 'Onion', status: 'Inactive' },
  leak7: { group: 'Leak', tags: ['Leak', 'Combo list'], title: 'Mixed logins, freight and ports', text: 'A merged list from older leaks. 44 lines end in harborlane.example.', addr: 'http://frm2x…9hsa.onion/t/20102', date: '30 Nov 2026', net: 'Onion', status: 'Inactive' },
  leak8: { group: 'Leak', tags: ['Leak', 'Source code'], title: 'Booking widget source', text: 'A copy of the web booking form with test keys left in the settings file.', addr: 'https://codeshare.example/p/7731', date: '27 Nov 2026', net: 'Clearnet', status: 'Inactive' },
  leak9: { group: 'Leak', tags: ['Leak', 'Databases'], title: 'Newsletter addresses, 12,400 rows', text: 'Email addresses and sign-up dates only.', addr: 'http://k7zq4v…m2ad.onion/thread/86120', date: '19 Nov 2026', net: 'Onion', status: 'Inactive' },
  leak10: { group: 'Leak', tags: ['Leak', 'Documents'], title: 'Insurance claims, two folders', text: 'Claim letters with names and addresses, dated 2024 and 2025.', addr: 'http://d0cs7…p2ma.i2p/f/2190', date: '12 Nov 2026', net: 'I2P', status: 'Inactive' },
  leak11: { group: 'Leak', tags: ['Leak', 'Combo list'], title: 'Partner portal logins', text: 'Eleven staff accounts of harborlane.example in a list of 2,000.', addr: 'http://frm2x…9hsa.onion/t/19877', date: '3 Nov 2026', net: 'Onion', status: 'Inactive' },
  leak12: { group: 'Leak', tags: ['Leak', 'Databases'], title: 'Tracking numbers, old export', text: 'Parcel numbers and town names. The seller asks for very little.', addr: 'http://k7zq4v…m2ad.onion/thread/85002', date: '21 Oct 2026', net: 'Onion', status: 'Inactive' },
  market: { group: 'Market', tags: ['Marketplace', 'Access'], title: 'VPN access, freight company, EU, 1,200 hosts', text: 'Seller offers one working account for a remote access gateway. The sample shown in the listing ends in harborlane.example.', addr: 'http://mrkt8…u3qe.onion/item/50917', date: '9 Dec 2026', net: 'Onion', status: 'Inactive' },
  market2: { group: 'Market', tags: ['Marketplace', 'Accounts'], title: 'Parcel service accounts, sold in tens', text: 'The seller replaces accounts that stop working within a day.', addr: 'http://mrkt8…u3qe.onion/item/50388', date: '7 Dec 2026', net: 'Onion', status: 'Idle' },
  generic: { group: 'Generic', tags: ['Forums', 'Hacking'], title: 'Looking for a partner with shipping contacts', text: 'A reply from 6 December names harborlane.example among companies the author claims to have reached.', addr: 'http://frm2x…9hsa.onion/t/20415', date: '6 Dec 2026', net: 'Onion', status: 'Active' },
  tracking: { group: 'Tracking', tags: ['Tracking', 'Breach'], title: 'Harbor Lane Freight: disclosure filed with regulator', text: 'The company reported unauthorised access to a customer portal between 28 November and 3 December.', addr: 'https://breachwatch.example/h/harbor-lane', date: '16 Dec 2026', net: 'Clearnet', status: 'Active' },
  news: { group: 'News', tags: ['News'], title: 'Freight firm confirms customer data was copied', text: 'Harbor Lane Freight says card numbers were not stored on the affected portal, and that customers will be contacted by email.', addr: 'https://portdaily.example/harbor-lane-breach', date: '17 Dec 2026', net: 'Clearnet', status: 'Active' },
  gen1: { tags: ['Forums', 'General'], title: 'Weekly index of new hidden services', text: '63 addresses first seen this week, grouped by topic.', addr: 'http://idx5t…w8kd.onion/week-51', date: '23 Dec 2026', net: 'Onion', status: 'Active' },
  gen2: { tags: ['Hacking', 'Swarm'], title: 'Router default logins, updated list', text: 'Models and firmware versions, added by readers.', addr: 'http://n4b2k…t6ra.i2p/routers', date: '22 Dec 2026', net: 'I2P', status: 'Idle' },
  gen3: { tags: ['Marketplaces'], title: 'Vendor verification rules, version 4', text: 'Deposit, waiting time and how disputes work.', addr: 'http://mrkt8…u3qe.onion/rules', date: '21 Dec 2026', net: 'Onion', status: 'Active' },
};

// ---- compromised sites
export const SITES = {
  site1: { type: 'Hacked', date: '14 Dec 2026', url: 'track.harborlane.example/index', host: 'track.harborlane.example', team: 'NightDock', attacker: 'v0ltq', ip: '203.0.113.48', server: 'nginx 1.22', net: 'Clearnet', breach: 'Home page replaced', location: 'Rotterdam, Netherlands' },
  site2: { type: 'Phishing', date: '13 Dec 2026', url: 'harborlane-login.example/sso', host: 'harborlane-login.example', team: '', attacker: '', ip: '198.51.100.27', server: 'Apache', net: 'Clearnet', breach: 'Copy of the staff sign-in page', location: 'Not known' },
  site3: { type: 'Databases', date: '9 Dec 2026', url: 'files.harborlane.example/backup', host: 'files.harborlane.example', team: '', attacker: '', ip: '203.0.113.77', server: 'nginx 1.22', net: 'Clearnet', breach: 'Open backup folder', location: 'Rotterdam, Netherlands' },
};

// ---- social posts and chat messages
export const POSTS = {
  forum: { author: 'forum_user_208', url: 'forum.example/t/99120', platform: 'Forum', title: 'Courier portals with weak reset links', text: 'Three portals I tested send the reset code back in the page itself. Not naming them here, ask in the thread.', date: '19 Dec 2026', views: '742' },
  post1: { author: 'dockside_intel', url: 'mastodon.example/@dockside_intel/1142', platform: 'Mastodon', text: 'Seeing harborlane.example mailboxes in a fresh combo list this morning. Mostly customer accounts, a few staff. Reset passwords if you ship with them.', hash: ['databreach', 'logistics'], links: ['portdaily.example/harbor-lane-breach'], date: '18 Dec 2026', views: '1,904' },
  paste: { author: 'guest_7731', url: 'pastebin.example/Qx81mZ', platform: 'Pastebin', title: 'harborlane hosts', code: ['track.harborlane.example   203.0.113.48', 'mail.harborlane.example    203.0.113.51', 'vpn.harborlane.example     203.0.113.60', 'crm.harborlane.example     198.51.100.9'], date: '12 Dec 2026', views: '388' },
};
export const CHATS = {
  chat1: { channel: 'Cargo Leaks', url: 't.me/cargoleaks_example/4471', tags: ['Telegram', 'Data leak', 'Logistics'], sender: 'clerk_9', time: '18 Dec, 09:14', likes: '84', shares: '19', summary: 'The sender offers a customer list from a freight company, shares a sample file and asks buyers to write privately. The price drops if the buyer takes all three files.', text: 'fresh from this week, harborlane, 214k rows, sample attached. escrow ok, no resale', full: ['fresh from this week, harborlane, 214k rows, sample attached.', 'fields: name, work mail, phone, address, hash. escrow ok, no resale. write in private, first come first served'], files: [['harborlane_sample.csv', '84 KB'], ['columns.txt', '1 KB']], date: '18 Dec 2026', views: '6,120', comments: '37' },
  chat2: { channel: 'Night Dock', url: 't.me/nightdock_example/902', tags: ['Telegram', 'Defacement'], sender: 'v0ltq', time: '14 Dec, 22:40', likes: '51', shares: '8', text: 'track.harborlane.example is ours now. mirror below', links: ['mirror.example/z/40118822'], date: '14 Dec 2026', views: '2,311', comments: '12' },
  chat3: { channel: 'Cargo Leaks', url: 't.me/cargoleaks_example/4460', tags: ['Telegram', 'Data leak'], sender: 'clerk_9', time: '16 Dec, 18:02', likes: '20', shares: '3', text: 'big freight file coming this week. harborlane and two smaller ones', date: '16 Dec 2026', views: '3,870', comments: '9' },
  chat4: { channel: 'Port Talk', url: 't.me/porttalk_example/118', tags: ['Telegram'], sender: 'hook_and_line', time: '13 Dec, 07:55', likes: '6', shares: '1', text: 'anyone else locked out of the harborlane tracking page today?', date: '13 Dec 2026', views: '640', comments: '14' },
};

// ---- exploits (the CVE numbers are real)
export const EXPLOITS = {
  panos: { risk: 'Critical', kind: 'CVE', date: '12 Apr 2024', title: 'Command injection in PAN‑OS GlobalProtect', source: 'National Vulnerability Database', ids: ['CVE-2024-3400', 'CWE-77'], target: 'PAN-OS 10.2, 11.0, 11.1', ev: 6, poc: true, tags: ['Exploit', 'Remote'], addr: 'nvd.nist.gov/vuln/detail/CVE-2024-3400', platform: 'Hardware', remote: 'Remote' },
  ssh: { risk: 'High', kind: 'CVE', date: '1 Jul 2024', title: 'OpenSSH server: race condition in login handling', source: 'Exploit archive', ids: ['CVE-2024-6387', 'CWE-364'], target: 'OpenSSH 8.5p1 to 9.7p1, Linux', ev: 4, poc: true, tags: ['Exploit', 'Remote'], addr: 'nvd.nist.gov/vuln/detail/CVE-2024-6387', platform: 'Linux', remote: 'Remote' },
  php: { risk: 'Critical', kind: 'CVE', date: '9 Jun 2024', title: 'PHP on Windows: argument injection in CGI mode', source: 'Exploit archive', ids: ['CVE-2024-4577', 'CWE-78'], target: 'PHP 8.1, 8.2, 8.3 on Windows', ev: 4, poc: true, tags: ['Exploit', 'Remote'], addr: 'nvd.nist.gov/vuln/detail/CVE-2024-4577', platform: 'Windows', remote: 'Remote' },
  msmq: { risk: 'Critical', kind: 'CVE', date: '11 Jun 2024', title: 'Remote code execution in Windows message queuing', source: 'Vendor advisory', ids: ['CVE-2024-30080', 'CWE-416'], target: 'Windows Server 2016 to 2022', ev: 3, poc: false, tags: ['Exploit', 'Remote'], addr: 'nvd.nist.gov/vuln/detail/CVE-2024-30080', platform: 'Windows', remote: 'Remote' },
  form: { risk: '', kind: 'Tools', date: '2 Dec 2026', title: 'Stored script in a warehouse booking form', source: 'Researcher blog', ids: ['CWE-79'], target: 'Booking portal, web', ev: 1, poc: false, tags: ['Exploit', 'Web'], addr: 'research.example/booking-form', platform: 'Web', remote: 'Remote' },
};

// ---- actors and malware (APT28 and RedLine are real names, the counts are sample data)
export const ACTORS = {
  apt: { type: 'APT', date: '3 Dec 2026', title: 'APT28', source: 'threat group profile', tags: ['Espionage', 'Government', 'Logistics'], rows: [['Also known', 'Fancy Bear, Sofacy'], ['Country', 'Russia'], ['Families', 'X-Agent, Zebrocy']], facts: [['24', 'references'], ['112', 'artifacts']] },
  mal: { type: 'Malware', date: '15 Dec 2026', title: 'RedLine Stealer sample', source: 'reported by malware feed', tags: ['Stealer', 'exe', 'Windows'], rows: [['File', 'invoice_8841.exe', true], ['SHA-256', '9f2c41d7…c07ab3e8', true], ['Seen from', 'Netherlands']], facts: [['3', 'references'], ['9', 'artifacts']] },
};

// ---- stealer records. In `groups`, * marks a value that matches the search
export const LOGINS = {
  login1: { type: 'Login', tags: ['Password'], site: Q, more: 2, date: '19 Dec 2026', conf: 98, rows: [['Login', 'd.okafor@harborlane.example', 'mono'], ['IP', '203.0.113.114', 'mono']], pw: 'Quayside!4417', from: 'Cloud Logs 12, text file', groups: [['Email', ['d.okafor@harborlane.example', 'dispatch@harborlane.example', 'd.okafor@mailbox.example', 'dokafor88@post.example']], ['Domain', ['harborlane.example', 'track.harborlane.example', 'mailbox.example']], ['Password', ['Quayside!4417', 'dokafor1988'], 'secret'], ['IP', ['203.0.113.114']], ['Phone', ['+31 20 555 0114']]], raw: 'https://harborlane.example/login:d.okafor@harborlane.example:Quayside!4417' },
  card1: { type: 'Card', tags: ['Subdomain'], site: 'pay.harborlane.example', date: '17 Dec 2026', conf: 81, card: ['541275••••••0912', 'M. REYES', '08/28'], rows: [['IP', '198.51.100.61', 'mono']], from: 'Checkout Drop, CSV file', groups: [['Domain', ['pay.harborlane.example', 'harborlane.example']], ['Email', ['m.reyes@harborlane.example', 'mreyes@post.example']], ['Name', ['M. REYES']], ['IP', ['198.51.100.61']], ['Phone', ['+31 20 555 0161']]] },
  session1: { type: 'Session', tags: ['Subdomain'], site: 'crm.harborlane.example', date: '15 Dec 2026', conf: 74, rows: [['Cookie', 'hl_session', 'mono'], ['Expires', '2 Jan 2027, 9 days left'], ['Browser', 'Chrome 142', 'mono'], ['IP', '203.0.113.20', 'mono']], from: 'Cloud Logs 12, cookie file', groups: [['Domain', ['crm.harborlane.example', 'harborlane.example']], ['Cookie', ['hl_session', 'hl_lang']], ['IP', ['203.0.113.20']]] },
  login2: { type: 'Login', tags: ['Password', 'Subdomain'], site: 'mail.harborlane.example', date: '16 Dec 2026', conf: 90, rows: [['Login', 'dispatch@harborlane.example', 'mono'], ['IP', '198.51.100.80', 'mono']], pw: 'Dispatch#2025', from: 'Log Harbor, text file', groups: [['Email', ['dispatch@harborlane.example', 'depot4@harborlane.example']], ['Domain', ['mail.harborlane.example', 'harborlane.example']], ['Password', ['Dispatch#2025'], 'secret'], ['IP', ['198.51.100.80']]] },
};

const hosts = ['track', 'mail', 'vpn', 'crm', 'pay', 'files', 'api', 'depot1', 'depot2', 'depot3', 'depot4', 'www', 'shop', 'staff', 'time', 'print', 'test', 'old'].map((h) => `${h}.${Q}`);
export const THREATS = {
  threat1: { source: 'Telegram', date: '18 Dec 2026', title: 'Customer list from a freight company, 214k rows', domain: Q, text: 'Sample of 500 rows posted in a public channel, with staff mailboxes at the top of the file.', groups: [['Email', ['d.okafor@harborlane.example', 'dispatch@harborlane.example', 'bookings@harborlane.example', 'it-admin@harborlane.example']], ['Domain', ['harborlane.example', 'mailbox.example']], ['File', ['harborlane_sample.csv', 'columns.txt']], ['Hash', ['77ab0c1e…e2f940aa']]] },
  threat2: { source: 'Forum', date: '11 Dec 2026', title: 'Combined dump: shipping and customs portals', domain: Q, text: 'A merged file from several portals. harborlane.example is one of 31 domains named in it.', total: '1,284', groups: [['Email', ['ap@harborlane.example', 'dispatch@harborlane.example', 'it-admin@harborlane.example', 'm.reyes@harborlane.example', 'bookings@northquay.example', 'claims@northquay.example', 'customs@tidegate.example', 'desk@tidegate.example'], '', 812], ['Domain', ['harborlane.example', 'northquay.example', 'tidegate.example'], '', 31], ['Password', ['Welcome2024', 'northquay1'], 'secret', 306], ['IP', ['203.0.113.114', '198.51.100.27'], '', 74], ['Phone', ['+31 20 555 0190'], '', 41], ['Username', ['dispatch', 'm.reyes'], '', 20]] },
  threat3: { source: 'Paste site', date: '12 Dec 2026', title: 'Host list for a logistics company', domain: `track.${Q}`, text: 'Eighteen host names with their addresses. Four answer on remote access ports.', groups: [['Domain', hosts], ['IP', ['203.0.113.48', '203.0.113.51', '203.0.113.60', '198.51.100.9']]] },
};

// ---- Deep Search: ten groups, in the app's order. `n` is the sample total.
export const GROUPS = [
  { id: 'ip', title: 'IP Threat Report', tab: 'IP Threats', n: 3, kind: 'site', ids: ['site1', 'site2', 'site3'], platform: 'Data Breach' },
  { id: 'leak', title: 'Leak', tab: 'Leak', n: 12, kind: 'report', ids: ['leak1', 'leak2', 'leak3', 'leak4', 'leak5', 'leak6', 'leak7', 'leak8', 'leak9', 'leak10', 'leak11', 'leak12'], platform: 'Data Breach' },
  { id: 'market', title: 'Market', tab: 'Market', n: 1, kind: 'report', ids: ['market'], platform: 'Marketplace' },
  { id: 'chat', title: 'Chat', tab: 'Chat', n: 48, kind: 'chat', ids: ['chat1', 'chat2', 'chat3', 'chat4'], platform: 'Chat' },
  { id: 'actors', title: 'Actors & Malware', tab: 'Actors & Malware', n: 2, kind: 'actor', ids: ['apt', 'mal'], platform: 'APT' },
  { id: 'exploit', title: 'Exploit', tab: 'Exploit', n: 2, kind: 'exploit', ids: ['panos', 'ssh'], platform: 'Exploit' },
  { id: 'generic', title: 'Generic', tab: 'Generic', n: 1, kind: 'report', ids: ['generic'], platform: 'General Intelligence' },
  { id: 'tracking', title: 'Tracking', tab: 'Tracking', n: 1, kind: 'report', ids: ['tracking'], platform: 'General Intelligence' },
  { id: 'news', title: 'News', tab: 'News', n: 1, kind: 'report', ids: ['news'], platform: 'General Intelligence' },
  { id: 'social', title: 'Social', tab: 'Social', n: 2, kind: 'post', ids: ['post1', 'paste'], platform: 'Social' },
];

export const TABLES = { report: REPORTS, site: SITES, chat: CHATS, post: POSTS, exploit: EXPLOITS, actor: ACTORS, login: LOGINS, threat: THREATS };
export const find = (kind, id) => TABLES[kind]?.[id];
