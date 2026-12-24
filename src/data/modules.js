// The nine modules share one screen. `items` are [kind, id, tab].
const R = (...ids) => ids.map((id) => ['report', id]);
export const MODULES = {
  general: { name: 'General Intelligence', icon: 'file', ph: 'Search reports', total: '50+', unit: 'reports', items: R('gen1', 'gen2', 'gen3', 'generic'),
    filters: { by: 4, net: true, date: true, pick: ['Content type', ['All', 'General', 'Swarm', 'Forums', 'News', 'Stolen', 'Drugs', 'Hacking', 'Marketplaces', 'Cryptocurrency', 'Leaks']], safe: true }, suggest: ['hidden services', 'router logins', 'shipping contacts'] },
  breach: { name: 'Data Breach', icon: 'database', ph: 'Company, domain or file', total: '50+', unit: 'reports', items: R('leak1', 'leak4', 'leak2', 'leak5', 'leak3', 'leak6'),
    filters: { by: 4, net: true, date: true }, suggest: ['harborlane.example', 'payroll', 'driver contact list'] },
  market: { name: 'Marketplace', icon: 'store', ph: 'Product, seller or market', total: '50+', unit: 'listings', items: R('market', 'market2'),
    filters: { by: 4, net: true, date: true }, suggest: ['vpn access', 'vpn access company', 'vpn accounts', 'vpn access eu', 'parcel accounts'] },
  compromise: { name: 'Compromise Monitoring', icon: 'shield', ph: 'Site, IP, team or attacker', total: '50+', unit: 'records', tabs: ['All', 'Hacked', 'Phishing', 'Databases'], items: [['site', 'site1', 'Hacked'], ['site', 'site2', 'Phishing'], ['site', 'site3', 'Databases']],
    filters: { by: 3, net: true, date: true, pick: ['Threat type', ['All', 'Hacked', 'Malicious redirect', 'Malware URL', 'Open directory', 'Phishing', 'Phishing domain', 'Scam', 'Spam URL', 'Typosquatting']] }, suggest: ['NightDock', 'v0ltq', '203.0.113.48'] },
  social: { name: 'Social', icon: 'messages', ph: 'Keyword, username or channel', total: '100+', unit: 'posts', tabs: ['All', 'Twitter', 'Mastodon', 'Pastebin', 'Forum', 'Reddit', 'Facebook', 'YouTube'], items: [['post', 'forum', 'Forum'], ['chat', 'chat1', ''], ['post', 'post1', 'Mastodon'], ['post', 'paste', 'Pastebin']],
    filters: { by: 4, date: true }, suggest: ['harborlane hosts', 'dockside_intel', 'Cargo Leaks'] },
  exploit: { name: 'Exploit', icon: 'bug', ph: 'CVE, product or keyword', total: '', unit: 'exploits', tabs: ['All', 'CVE', 'Tools', 'Zero-day'], items: [['exploit', 'panos', 'CVE'], ['exploit', 'php', 'CVE'], ['exploit', 'msmq', 'CVE'], ['exploit', 'ssh', 'CVE'], ['exploit', 'form', 'Tools']],
    filters: { by: 4, net: true, date: true, exploit: true }, suggest: ['CVE-2024-3400', 'Windows', 'OpenSSH'] },
  actors: { name: 'Actors and Malware', icon: 'biohazard', ph: 'Actor, family, hash or country', total: '100+', unit: 'records', tabs: ['All', 'APT', 'Malware', 'Compromised'], items: [['actor', 'apt', 'APT'], ['actor', 'mal', 'Malware']],
    filters: { by: 4, date: true, actor: true }, suggest: ['APT28', 'RedLine', 'Russia'] },
  news: { name: 'News and Feed', icon: 'newspaper', ph: 'Headline, company or keyword', total: '50+', unit: 'stories', tabs: ['News', 'Tracking'], items: [['report', 'news', 'News'], ['report', 'tracking', 'Tracking']],
    filters: { by: 4, date: true }, suggest: ['freight', 'regulator'] },
  stealer: { name: 'Stealerlogs', icon: 'key', ph: 'Email, domain, IP or username', start: 'harborlane.example', total: '1,342', unit: 'records', refine: true, items: [['login', 'login1'], ['login', 'login2'], ['login', 'card1'], ['login', 'session1']],
    filters: { match: true, date: true, password: true }, suggest: ['harborlane.example', 'mail.harborlane.example', 'd.okafor@harborlane.example'] },
};
export const LOCKED = { ioc: 'OSINT advanced', stealer: 'OSINT advanced', actors: 'OSINT basic' };
