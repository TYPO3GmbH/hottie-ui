const colors = ['orange', 'blue', 'red', 'green', 'violet'];
// The last row and the first column stay in sight below the other layers.
const swatches = [
    '--color-white', '--color-lighter', '--color-light', '--color-dark', '--color-secondary',
    '--bs-gray-200', '--bs-gray-300', '--bs-gray-400', '--bs-gray-600', '--bs-gray-700',
    ...[1, 2, 3, 4, 5].map((step) => `--chart-${step}`),
    ...colors.map((name) => `--color-${name}-soft`),
    ...colors.map((name) => `--color-${name}`),
];

// The mark, opened up: the colour tokens, the components built on them, TYPO3 on top.
export const Hero = ({ children }) => (
    <div className="hui-hero">
        <div className="hui-hero-text">{children}</div>
        <div className="hui-stack" aria-hidden="true" inert>
            <div className="hui-layer is-tokens">
                {swatches.map((name) => <i key={name} style={{ background: `var(${name})` }} />)}
            </div>
            <div className="hui-layer is-components">
                <p>
                    <button type="button" className="btn btn-primary">Save</button> <button type="button" className="btn btn-default">Cancel</button> <span className="badge text-bg-success">Merged</span>
                </p>
                <div className="alert alert-info">The import is queued.</div>
                <input className="form-control" defaultValue="BlogController.php" tabIndex={-1} />
                <div className="alert alert-warning">Change #88413 was put on hold.</div>
                <div className="alert alert-danger">Change #88414 was rejected.</div>
            </div>
            <div className="hui-layer is-typo3">
                <svg viewBox="-9 -9 58 58" fill="currentColor">
                    <path d="M29.74 27.38C29.2 27.54 28.63 27.63 28.06 27.62C23.06 27.62 15.61 9.98 15.61 4.12C15.61 1.95 16.12 1.23 16.84 .62C10.67 1.34 3.26 3.62 .84 6.48C.23 7.47-.05 8.62 0 9.78C0 18.94 9.79 39.78 16.69 39.78C19.88 39.78 25.26 34.53 29.69 27.43Z" />
                    <path d="M26.52 0C32.9 0 39.29 1 39.29 4.63C39.29 11.94 34.65 20.79 32.29 20.79C28.07 20.79 22.82 9.06 22.82 3.19C22.82.51 23.82 0 26.53 0Z" />
                </svg>
            </div>
        </div>
    </div>
);
