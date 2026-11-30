import { useMemo, useState } from 'react';
import Nav from '../components/Nav.jsx';
import Footer from '../components/Footer.jsx';
import PageHeader from '../components/PageHeader.jsx';
import InstitucionesRed from '../components/InstitucionesRed.jsx';
import useReveal from '../hooks/useReveal.js';
import useScrollProgress from '../hooks/useScrollProgress.js';
import usePageMeta from '../hooks/usePageMeta.js';
import { MIEMBROS, DIVISION_ESTUDIANTIL } from '../data/miembros.js';
import { INSTITUCIONES } from '../data/instituciones.js';
import '../styles/miembros.css';

const collator = new Intl.Collator('es', { sensitivity: 'base' });

// Quita acentos y pasa a minúsculas para que la búsqueda no dependa de ellos.
function normaliza(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

const ROL = {
  comite: 'Comité ejecutivo',
};

const HONOR = MIEMBROS.filter((m) => m.rol === 'honor');

// Directorio: todos los miembros salvo el Comité de honor (que va arriba).
const ORDENADOS = MIEMBROS.filter((m) => m.rol !== 'honor').sort(
  (a, b) => collator.compare(a.apellidos, b.apellidos) || collator.compare(a.nombre, b.nombre)
);

// Opciones del filtro: solo instituciones con al menos una persona.
const OPCIONES = [...new Set(ORDENADOS.map((m) => m.inst).filter(Boolean))]
  .map((k) => ({ key: k, nombre: INSTITUCIONES[k].nombre }))
  .sort((a, b) => collator.compare(a.nombre, b.nombre));

export default function MiembrosRed() {
  useScrollProgress();
  useReveal();

  usePageMeta({
    title: 'Miembros de la red · REMACV',
    description: 'Directorio de las personas que integran la Red Mexicana de Análisis de Ciclo de Vida y de las instituciones que representan.',
    path: '/miembros',
  });

  const [q, setQ] = useState('');
  const [inst, setInst] = useState('');

  const lista = useMemo(() => {
    const nq = normaliza(q.trim());
    return ORDENADOS.filter(
      (m) => (!inst || m.inst === inst) && (!nq || normaliza(m.nombre).includes(nq))
    );
  }, [q, inst]);

  return (
    <>
      <div className="scroll-progress" id="scrollProgress"></div>
      <Nav />

      <PageHeader
        crumb="Miembros de la red"
        title={<>Miembros <em>de la red.</em></>}
        lede="La División estudiantil, el Comité de honor y las personas que integran la REMACV."
      />

      <section className="section-pad mr-bloque" id="division-estudiantil">
        <div className="container">
          <div className="mr-head reveal">
            <span className="section-eyebrow">División estudiantil</span>
            <h2 className="section-title">Líneas de la <em>División estudiantil.</em></h2>
          </div>
          <ol className="div-grid">
            {DIVISION_ESTUDIANTIL.map((d, k) => (
              <li className="div-card reveal" key={d}>
                <span className="div-num">{String(k + 1).padStart(2, '0')}</span>
                <h3>{d}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad mr-bloque mr-honor" id="comite-honor">
        <div className="container">
          <div className="mr-head reveal">
            <span className="section-eyebrow">Comité de honor</span>
            <h2 className="section-title">Comité <em>de honor.</em></h2>
          </div>
          <ul className="honor-grid">
            {HONOR.map((m) => (
              <li className="honor-card reveal" key={m.nombre}>
                <span className="dir-rol">Socia fundadora</span>
                <h3>{m.nombre}</h3>
                <p className="dir-inst">{INSTITUCIONES[m.inst].nombre}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad directorio" id="directorio">
        <div className="container">
          <div className="mr-head reveal">
            <span className="section-eyebrow">Miembros</span>
            <h2 className="section-title">Miembros <em>de la red.</em></h2>
          </div>
          <div className="dir-tools reveal">
            <div className="field">
              <label htmlFor="dir-q">Buscar por nombre</label>
              <input
                id="dir-q"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Escribe un nombre o apellido"
                autoComplete="off"
              />
            </div>
            <div className="field">
              <label htmlFor="dir-inst">Institución</label>
              <select id="dir-inst" value={inst} onChange={(e) => setInst(e.target.value)}>
                <option value="">Todas las instituciones</option>
                {OPCIONES.map((o) => (
                  <option key={o.key} value={o.key}>{o.nombre}</option>
                ))}
              </select>
            </div>
            <p className="dir-count" aria-live="polite">
              {lista.length === ORDENADOS.length
                ? `${ORDENADOS.length} personas`
                : `${lista.length} de ${ORDENADOS.length} personas`}
            </p>
          </div>

          {lista.length > 0 ? (
            <ul className="dir-grid">
              {lista.map((m) => {
                const i = m.inst ? INSTITUCIONES[m.inst] : null;
                return (
                  <li className="dir-card" key={m.nombre}>
                    <div className="dir-head">
                      {i && <span className="dir-sig">{i.sigla}</span>}
                      {ROL[m.rol] && <span className="dir-rol">{ROL[m.rol]}</span>}
                    </div>
                    <h3>{m.nombre}</h3>
                    {i && <p className="dir-inst">{i.nombre}</p>}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="dir-empty">
              No encontramos personas con esos criterios.
              <button type="button" onClick={() => { setQ(''); setInst(''); }}>
                Limpiar filtros
              </button>
            </p>
          )}
        </div>
      </section>

      <InstitucionesRed />

      <Footer />
    </>
  );
}
