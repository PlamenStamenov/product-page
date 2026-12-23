import { useState } from 'react';
import { COLORS, PRICE_BANDS } from '../lib/catalog';

const toggle = (list, value) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

export default function Filters({ filters, onChange }) {
    const { colors, bands } = filters;
    const [expanded, setExpanded] = useState(false); // Only used on small screens
    const active = colors.length + bands.length;

    return (
        <aside className={`filters ${expanded ? 'is-expanded' : ''}`} aria-label="Filters">
            <button
                className="button button--outline filters-toggle"
                aria-expanded={expanded}
                onClick={() => setExpanded(!expanded)}
            >
                {expanded ? 'Hide filters' : 'Filters'}
                {active > 0 && ` (${active})`}
            </button>

            <fieldset>
                <legend>Colour</legend>
                <div className="swatches">
                    {COLORS.map((color) => (
                        <label key={color} className={`swatch hue-${color.toLowerCase()}`}>
                            <input
                                type="checkbox"
                                checked={colors.includes(color)}
                                onChange={() => onChange({ colors: toggle(colors, color) })}
                            />
                            {color}
                        </label>
                    ))}
                </div>
            </fieldset>

            <fieldset>
                <legend>Price</legend>
                {PRICE_BANDS.map(({ id, label }) => (
                    <label key={id} className="check">
                        <input
                            type="checkbox"
                            checked={bands.includes(id)}
                            onChange={() => onChange({ bands: toggle(bands, id) })}
                        />
                        {label}
                    </label>
                ))}
            </fieldset>

            {active > 0 && (
                <button className="link" onClick={() => onChange({ colors: [], bands: [] })}>
                    Clear filters
                </button>
            )}
        </aside>
    );
}
