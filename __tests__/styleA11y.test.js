/**
 * @jest-environment node
 */
const fs = require('fs')
const path = require('path')

const stylesDir = path.join(__dirname, '..', 'src', 'styles')
const globalScss = fs.readFileSync(path.join(stylesDir, '_global.scss'), 'utf8')
const variablesScss = fs.readFileSync(
    path.join(stylesDir, '_variables.scss'),
    'utf8'
)

const colorValue = name => {
    const match = variablesScss.match(
        new RegExp(`\\$${name}:\\s*(#[0-9a-fA-F]{6})`)
    )
    if (!match) throw new Error(`Color $${name} not found`)
    return match[1]
}

const relativeLuminance = hex => {
    const channels = hex
        .match(/[0-9a-f]{2}/gi)
        .map(component => parseInt(component, 16) / 255)
        .map(value =>
            value <= 0.03928
                ? value / 12.92
                : Math.pow((value + 0.055) / 1.055, 2.4)
        )

    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

const contrastRatio = (foreground, background) => {
    const lighter = Math.max(
        relativeLuminance(foreground),
        relativeLuminance(background)
    )
    const darker = Math.min(
        relativeLuminance(foreground),
        relativeLuminance(background)
    )

    return (lighter + 0.05) / (darker + 0.05)
}

describe('accessibility styles', () => {
    it('uses a percentage root font size so user text settings scale the page', () => {
        expect(globalScss).not.toMatch(/html\s*\{[^}]*font-size:\s*\d+px/s)
        expect(globalScss).toMatch(/html\s*\{[^}]*font-size:\s*62\.5%/s)
    })

    it('keeps $black text above WCAG AA contrast on light backgrounds', () => {
        const text = colorValue('black')

        expect(contrastRatio(text, colorValue('white'))).toBeGreaterThanOrEqual(
            4.5
        )
        expect(
            contrastRatio(text, colorValue('light-color'))
        ).toBeGreaterThanOrEqual(4.5)
    })
})
