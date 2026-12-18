/**
 * @jest-environment node
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, '..')

const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8')

describe('Netlify build configuration', () => {
    it('defines the build command, publish directory and pinned Node version', () => {
        const toml = read('netlify.toml')
        const nvmrc = read('.nvmrc').trim()

        expect(toml).toMatch(/\[build\]/)
        expect(toml).toMatch(/command\s*=\s*"pnpm run build"/)
        expect(toml).toMatch(/publish\s*=\s*"public"/)
        expect(toml).toMatch(
            new RegExp(`NODE_VERSION\\s*=\\s*"${nvmrc.replace(/\./g, '\\.')}"`)
        )
    })
})
