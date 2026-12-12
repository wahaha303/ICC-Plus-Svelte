// Regression checks for multi-select choices that use a simple variable and can go below 0.
//
// Run from ICCPlus/ or ICCPlus_Viewer/ after `npm install`:
//   node ../tests/multiselect-negative.mjs
//
// The script loads src/lib/store/store.svelte.ts through Vite's SSR loader, builds one choice
// with one score, presses plus and minus in a given order, and compares the point total after
// every step with the expected total. It exits with code 1 if any scenario fails.
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = process.cwd();
const require = createRequire(path.join(root, 'package.json'));
const load = (name) => import(pathToFileURL(require.resolve(name)).href);
const { createServer } = await load('vite');
const { svelte } = await load('@sveltejs/vite-plugin-svelte');

// The store reads these browser globals when it is imported.
globalThis.window ??= { innerWidth: 1280, addEventListener() {}, removeEventListener() {} };
globalThis.document ??= { createElement: () => ({ innerHTML: '', textContent: '' }), activeElement: null };
globalThis.CSS ??= { supports: () => false, escape: (v) => String(v) };

const START = 100;
const VALUE = 10;

// steps: '+' presses plus, '-' presses minus. totals: expected point total after each step.
const scenarios = [
    { name: 'above 0 only: up 2, down 2', steps: '++--', totals: [90, 80, 90, 100] },
    { name: 'down 1, up 1', steps: '-+', totals: [110, 100] },
    { name: 'down 2, up 2', steps: '--++', totals: [110, 120, 110, 100] },
    { name: 'up 1, down 2, up 1', steps: '+--+', totals: [90, 100, 110, 100] },
    { name: 'down 2, up 2, repeated', steps: '--++--++', totals: [110, 120, 110, 100, 110, 120, 110, 100] },
    { name: 'down 2, up 3, down 1', steps: '--+++-', totals: [110, 120, 110, 100, 90, 100] },
    {
        // The score requires the point total to be 105 or less. That is true before the minus step
        // and false after it, and the plus step still has to take the 10 points back.
        name: 'down 1, up 1, score requirement stops being met below 0',
        steps: '-+',
        totals: [110, 100],
        score: { requireds: [{ required: true, requireds: [], orRequired: [], id: '', type: 'points', reqId: 'pt', reqId1: '', reqId2: '', reqId3: '', reqPoints: 105, cmpType: 0, operator: '4', showRequired: false, beforeText: '', afterText: '' }] },
    },
];

const server = await createServer({
    configFile: false,
    root,
    logLevel: 'error',
    plugins: [svelte()],
    resolve: { alias: { $lib: path.join(root, 'src/lib') } },
    server: { middlewareMode: true, hmr: false, ws: false },
    appType: 'custom',
    optimizeDeps: { noDiscovery: true },
});

let failures = 0;
try {
    const store = await server.ssrLoadModule('/src/lib/store/store.svelte.ts');
    const { app, choiceMap, pointTypeMap, activatedMap, selectedOneMore, selectedOneLess } = store;

    for (const scenario of scenarios) {
        app.rows.length = 0;
        app.pointTypes.length = 0;
        choiceMap.clear();
        pointTypeMap.clear();
        activatedMap.clear();

        const point = { id: 'pt', name: 'Points', startingSum: START, activatedId: '', beforeText: '', afterText: '' };
        const score = { id: 'pt', idx: 's1', value: VALUE, type: '', requireds: [], beforeText: '', afterText: '', showScore: true, ...scenario.score };
        const choice = {
            id: 'c1', title: 'Choice', text: '', image: '', template: 1, objectWidth: '',
            isActive: false, multipleUseVariable: 0, selectedThisManyTimesProp: 0,
            isSelectableMultiple: true, isMultipleUseVariable: true,
            numMultipleTimesMinus: -5, numMultipleTimesPluss: 5,
            requireds: [], addons: [], groups: [], scores: [score],
        };
        const row = { id: 'r1', title: '', objects: [choice], allowedChoices: 0, currentChoices: 0, requireds: [] };
        app.pointTypes.push(point);
        app.rows.push(row);
        pointTypeMap.set(point.id, point);
        choiceMap.set(choice.id, { choice, row });

        const seen = [];
        for (const step of scenario.steps) {
            if (step === '+') await selectedOneMore(choice, row, { linkedObjects: [] });
            else await selectedOneLess(choice, row, { linkedObjects: [] });
            seen.push(point.startingSum);
        }

        const ok = seen.length === scenario.totals.length && seen.every((v, i) => v === scenario.totals[i]);
        if (!ok) failures += 1;
        console.log(`${ok ? 'PASS' : 'FAIL'}  ${scenario.name} (${scenario.steps})`);
        if (!ok) {
            console.log(`      expected totals: ${scenario.totals.join(', ')}`);
            console.log(`      actual totals:   ${seen.join(', ')}`);
        }
    }
} finally {
    await server.close();
}

console.log(failures === 0 ? '\nAll scenarios passed.' : `\n${failures} scenario(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
