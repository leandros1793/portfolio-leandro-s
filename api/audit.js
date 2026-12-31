// Función serverless de Vercel: /api/audit?url=...
// Llama a Google PageSpeed Insights (gratis). Si existe PAGESPEED_API_KEY en Vercel, la usa
// para tener más cupo diario; si no, funciona igual con el cupo anónimo.

const AUDITS = [
  ['largest-contentful-paint', 'LCP'],
  ['cumulative-layout-shift', 'CLS'],
  ['total-blocking-time', 'TBT'],
  ['first-contentful-paint', 'FCP'],
  ['speed-index', 'SI'],
];

const normalizeUrl = (raw) => {
  let u = String(raw || '').trim();
  if (!u) return null;
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  try {
    const parsed = new URL(u);
    if (!parsed.hostname.includes('.')) return null;
    if (/^(localhost|127\.|10\.|192\.168\.)/.test(parsed.hostname)) return null;
    return parsed.toString();
  } catch (e) {
    return null;
  }
};

module.exports = async (req, res) => {
  const url = normalizeUrl(req.query?.url);
  const strategy = req.query?.strategy === 'desktop' ? 'desktop' : 'mobile';
  if (!url) return res.status(400).json({ error: 'invalid_url' });

  const params = new URLSearchParams({ url, strategy });
  ['performance', 'seo', 'accessibility', 'best-practices'].forEach((c) => params.append('category', c));
  if (process.env.PAGESPEED_API_KEY) params.set('key', process.env.PAGESPEED_API_KEY);

  try {
    const r = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${params}`);
    if (!r.ok) {
      const txt = await r.text();
      console.error('PSI error', r.status, txt.slice(0, 300));
      return res.status(200).json({ error: r.status === 429 ? 'quota' : 'unreachable' });
    }
    const data = await r.json();
    const lh = data.lighthouseResult || {};
    const cats = lh.categories || {};
    const audits = lh.audits || {};
    const score = (c) => (cats[c] && typeof cats[c].score === 'number' ? Math.round(cats[c].score * 100) : null);

    const metrics = AUDITS.map(([id, label]) => ({
      id,
      label,
      value: audits[id]?.displayValue || '-',
      score: typeof audits[id]?.score === 'number' ? audits[id].score : null,
    }));

    const opportunities = Object.values(audits)
      .filter((a) => a?.details?.type === 'opportunity' && typeof a.score === 'number' && a.score < 0.9)
      .map((a) => ({
        id: a.id,
        title: a.title,
        savingsMs: Math.round(a.details.overallSavingsMs || 0),
        savingsBytes: Math.round(a.details.overallSavingsBytes || 0),
      }))
      .sort((a, b) => b.savingsMs - a.savingsMs || b.savingsBytes - a.savingsBytes)
      .slice(0, 5);

    res.setHeader('Cache-Control', 's-maxage=3600');
    return res.status(200).json({
      url: lh.finalDisplayedUrl || lh.finalUrl || url,
      strategy,
      scores: {
        performance: score('performance'),
        seo: score('seo'),
        accessibility: score('accessibility'),
        bestPractices: score('best-practices'),
      },
      metrics,
      opportunities,
    });
  } catch (e) {
    console.error('Audit error', e);
    return res.status(200).json({ error: 'unreachable' });
  }
};
