import React, { useEffect, useState } from 'react';
import './auditor.css';
import { RiWhatsappLine } from 'react-icons/ri';
import { FiSearch, FiSmartphone, FiMonitor } from 'react-icons/fi';
import { useLang } from '../../i18n/LanguageContext';

const WHATSAPP = '5493512295662';

const colorFor = (s) => (s === null ? 'gray' : s >= 90 ? 'good' : s >= 50 ? 'mid' : 'bad');
const metricColor = (s) => (s === null ? 'gray' : s >= 0.9 ? 'good' : s >= 0.5 ? 'mid' : 'bad');

const Gauge = ({ value, label }) => {
  const v = value ?? 0;
  const c = 2 * Math.PI * 42;
  return (
    <div className={`gauge gauge--${colorFor(value)}`}>
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="42" className="gauge__bg" />
        <circle cx="50" cy="50" r="42" className="gauge__fg" strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} />
      </svg>
      <span className="gauge__value">{value ?? '–'}</span>
      <small className="gauge__label">{label}</small>
    </div>
  );
};

const Auditor = () => {
  const { t } = useLang();
  const [url, setUrl] = useState('');
  const [strategy, setStrategy] = useState('mobile');
  const [status, setStatus] = useState('idle'); // idle | loading | done | error
  const [errorType, setErrorType] = useState('');
  const [result, setResult] = useState(null);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (status !== 'loading') return undefined;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [status]);

  const run = async (e) => {
    e.preventDefault();
    if (!url.trim()) return;
    setStatus('loading');
    setSeconds(0);
    setResult(null);
    try {
      const r = await fetch(`/api/audit?url=${encodeURIComponent(url.trim())}&strategy=${strategy}`);
      const data = await r.json();
      if (data.error) {
        setErrorType(data.error);
        setStatus('error');
        return;
      }
      setResult(data);
      setStatus('done');
    } catch (err) {
      setErrorType('unreachable');
      setStatus('error');
    }
  };

  const errorText = {
    invalid_url: t('Esa dirección no parece válida. Probá con algo como tutienda.com', "That address doesn't look valid. Try something like yourstore.com"),
    quota: t('Google está recibiendo muchas consultas en este momento. Probá de nuevo en unos minutos.', 'Google is receiving too many requests right now. Please try again in a few minutes.'),
    unreachable: t('No pudimos analizar ese sitio. Revisá que la dirección esté bien y que el sitio esté online.', "We couldn't analyze that site. Check the address and make sure the site is online."),
  };

  const waLink = () => {
    const perf = result?.scores?.performance;
    const msg = t(
      `Hola Leandro, analicé ${result?.url} en tu auditor y sacó ${perf}/100 de rendimiento. ¿Me ayudás a mejorarlo?`,
      `Hi Leandro, I analyzed ${result?.url} with your auditor and it scored ${perf}/100 on performance. Can you help me improve it?`
    );
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section className="auditor-page">
      <div className="container auditor-container">
        <div className="auditor-header">
          <h5>{t('Herramienta gratuita', 'Free tool')}</h5>
          <h1>{t('Auditor de velocidad web', 'Website speed auditor')}</h1>
          <p className="auditor-subtitle">
            {t(
              'Analizá cualquier sitio o tienda con Google PageSpeed Insights y mirá su rendimiento real: velocidad, SEO y qué mejorar primero.',
              'Analyze any website or store with Google PageSpeed Insights and see its real performance: speed, SEO and what to fix first.'
            )}
          </p>
        </div>

        <form className="auditor-form" onSubmit={run}>
          <div className="auditor-input">
            <FiSearch />
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={t('tutienda.com', 'yourstore.com')}
              disabled={status === 'loading'}
              aria-label="URL"
            />
          </div>
          <div className="auditor-strategy">
            <button type="button" className={strategy === 'mobile' ? 'active' : ''} onClick={() => setStrategy('mobile')}>
              <FiSmartphone /> {t('Celular', 'Mobile')}
            </button>
            <button type="button" className={strategy === 'desktop' ? 'active' : ''} onClick={() => setStrategy('desktop')}>
              <FiMonitor /> {t('Compu', 'Desktop')}
            </button>
          </div>
          <button type="submit" className="btn btn-primary" disabled={status === 'loading' || !url.trim()}>
            {status === 'loading' ? t('Analizando…', 'Analyzing…') : t('Analizar gratis', 'Analyze for free')}
          </button>
        </form>

        {status === 'loading' && (
          <div className="auditor-card auditor-loading">
            <div className="auditor-spinner" />
            <p>
              {t('Google está cargando el sitio y midiendo su rendimiento. Suele tardar entre 15 y 40 segundos…', 'Google is loading the site and measuring its performance. It usually takes 15 to 40 seconds…')}
            </p>
            <small>{seconds}s</small>
          </div>
        )}

        {status === 'error' && <div className="auditor-card auditor-error">{errorText[errorType] || errorText.unreachable}</div>}

        {status === 'done' && result && (
          <>
            <div className="auditor-card">
              <p className="auditor-result-url">
                {result.url} · {result.strategy === 'mobile' ? t('Celular', 'Mobile') : t('Compu', 'Desktop')}
              </p>
              <div className="auditor-gauges">
                <Gauge value={result.scores.performance} label={t('Rendimiento', 'Performance')} />
                <Gauge value={result.scores.seo} label="SEO" />
                <Gauge value={result.scores.accessibility} label={t('Accesibilidad', 'Accessibility')} />
                <Gauge value={result.scores.bestPractices} label={t('Buenas prácticas', 'Best practices')} />
              </div>
            </div>

            <div className="auditor-card">
              <h3>{t('Métricas de carga (Core Web Vitals)', 'Loading metrics (Core Web Vitals)')}</h3>
              <div className="auditor-metrics">
                {result.metrics.map((m) => (
                  <div key={m.id} className={`metric metric--${metricColor(m.score)}`}>
                    <span className="metric__label">{m.label}</span>
                    <span className="metric__value">{m.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {result.opportunities.length > 0 && (
              <div className="auditor-card">
                <h3>{t('Qué mejorar primero', 'What to fix first')}</h3>
                <ul className="auditor-opps">
                  {result.opportunities.map((o) => (
                    <li key={o.id}>
                      <span>{o.title}</span>
                      {o.savingsMs > 0 && (
                        <small>
                          {t('ahorro estimado', 'estimated savings')}: {(o.savingsMs / 1000).toFixed(1)}s
                        </small>
                      )}
                    </li>
                  ))}
                </ul>
                <small className="auditor-note">
                  {t('Los textos de las mejoras vienen de Google en inglés.', 'Improvement descriptions come from Google.')}
                </small>
              </div>
            )}

            <div className="auditor-card auditor-cta">
              <h3>{t('¿Querés que tu sitio cargue más rápido y venda más?', 'Want your site to load faster and sell more?')}</h3>
              <p>
                {t(
                  'Te reviso el resultado sin cargo y te digo qué conviene arreglar primero.',
                  "I'll review the results for free and tell you what's worth fixing first."
                )}
              </p>
              <a className="btn btn-primary" href={waLink()} target="_blank" rel="noreferrer">
                <RiWhatsappLine /> {t('Quiero mejorarlo', 'I want to improve it')}
              </a>
            </div>
          </>
        )}

        <p className="auditor-credit">
          {t('Datos reales de Google PageSpeed Insights.', 'Real data from Google PageSpeed Insights.')}
        </p>
      </div>
    </section>
  );
};

export default Auditor;
