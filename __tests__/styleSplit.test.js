/**
 * @jest-environment node
 */
const fs = require('fs')
const path = require('path')

const stylesDir = path.join(__dirname, '..', 'src', 'styles')
const mainScss = fs.readFileSync(path.join(stylesDir, '_main.scss'), 'utf8')

describe('Main stylesheet split', () => {
    it('keeps _main.scss as a short manifest of section partials', () => {
        const lines = mainScss
            .split(/\r?\n/)
            .map(line => line.trim())
            .filter(Boolean)

        const imports = lines.filter(line => line.startsWith('@import'))
        const rules = lines.filter(line => !line.startsWith('//'))

        expect(imports.length).toBeGreaterThanOrEqual(4)
        expect(rules.every(line => line.startsWith('@import'))).toBe(true)
    })

    it('imports section partials that exist and are individually small', () => {
        const imports = mainScss.match(/@import\s+'\.\/sections\/([^']+)'/g)
        expect(imports).not.toBeNull()

        imports.forEach(line => {
            const name = line.match(/\/([^/']+)'/)[1]
            const file = path.join(stylesDir, 'sections', `_${name}.scss`)
            expect(fs.existsSync(file)).toBe(true)

            const lineCount = fs.readFileSync(file, 'utf8').split(/\r?\n/)
                .length
            expect(lineCount).toBeLessThan(250)
        })
    })
})
