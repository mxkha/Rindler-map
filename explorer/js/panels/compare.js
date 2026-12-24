// Panel ★: the framework and the framework with mass, side by side, each at its own "today". §15, §17.
import * as M from '../model.js';
import { fix, sci } from '../plot.js';

const eq = (s) => ` <span class="eq">${s}</span>`;

export function mountCompare(root, store) {
  const table = root.querySelector('[data-out]');

  const update = () => {
    const sc = M.scales(store.H0(), "19'"); // both columns under the same alpha, as §17 reads it
    const F = M.framework;
    const U = store.mass();
    const m = store.state.m;
    const hub = sc.hubbleTimeGyr;
    const gly = (x) => `${fix(x * sc.LGly, 4)} Gly`;
    const uF = F.today;
    const uM = U.today;
    const bang = U.branch === 'bang';
    const never = '<i>never: it never expands as fast as the measured H₀</i>';
    const at = (f) => (uM === null ? '—' : f(uM));

    const rows = [
      ['Mass parameter m', '0', `${m === 0 ? '0' : sci(m)}${eq('(52)')}`],
      [
        'How it begins',
        `Bounce at radius L; no Big Bang${eq('(12)')}`,
        bang ? `Big Bang: a single point of 5D space${eq('(53)')}` : `Bounce at radius ${fix(U.a(0), 4)} L${eq('(53)')}`,
      ],
      [
        'Where it sits in 5D',
        `Outside the light cone of the 5D origin: the Rindler wedge${eq('(4)')}`,
        bang ? `Inside the light cone of the Big Bang point${eq('(54)')}` : 'Outside the light cone at the bounce, like the framework',
      ],
      ['"Today" means', `|Ω<sub>k</sub>| below 0.002${eq('(42)')}`, uM === null ? never : `H equals the measured H₀${eq('(57)')}`],
      [
        'Time since the start, today',
        `${fix(uF * hub, 4)} Gyr after the bounce`,
        at((u) => `${fix(u * hub, 4)} Gyr after the ${bang ? 'Big Bang' : 'bounce'}`),
      ],
      [
        'Expansion rate today',
        `${fix(F.H(uF) * sc.HinfKms, 4)} km/s/Mpc`,
        at((u) => `${fix(U.H(u) * sc.HinfKms, 4)} km/s/Mpc`),
      ],
      [
        'Slowing down or speeding up',
        'Speeding up ever since the bounce',
        bang
          ? uM !== null && U.a(uM) > U.aAcc
            ? `Slowed down until z = ${fix(U.a(uM) / U.aAcc - 1, 3)}, speeding up since`
            : `Slows down until radius ${fix(U.aAcc, 3)} L, then speeds up`
          : 'Speeding up ever since the bounce',
      ],
      ['Matter share of the density today', '0', at((u) => `${fix(100 * U.matterShare(u), 3)}% (Ω<sub>m</sub> = ${fix(U.omegaM(u), 4)})`)],
      [
        '5D acceleration of galaxies today',
        `α, constant${eq('(15)')}`,
        at((u) => `${fix(U.a5(u), 4)} α${U.a5(u) < 0 ? ' (still slowing: points inward)' : ''}${eq('(55)')}`),
      ],
      ['Radius of space today', gly(F.a(uF)), at((u) => gly(U.a(u)))],
      [
        'Event horizon today',
        gly(F.a(uF) * M.eventHorizonChiIn(F, uF)),
        at((u) => gly(U.a(u) * M.eventHorizonChiIn(U, u))),
      ],
      [
        'Far future',
        `de Sitter space of radius L = ${gly(1)}`,
        `The same de Sitter space, shifted by δ = ${fix(U.delta, 3)} L in 5D time${eq('(56)')}`,
      ],
      [
        'Total mass',
        '0',
        m === 0 ? '0' : `${sci(2 * Math.PI ** 2 * m * sc.rhoLambda * sc.L ** 3)} kg`,
      ],
    ];
    table.innerHTML = `<thead><tr><th></th><th class="fw">Framework, no mass</th><th class="ms">With mass</th></tr></thead>
      <tbody>${rows.map(([k, a, b]) => `<tr><th scope="row">${k}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody>`;
  };
  store.on(update);
  update();
}
