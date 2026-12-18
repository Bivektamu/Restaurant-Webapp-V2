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

describe('Netlify headers and redirects', () => {
    it('ships security headers for every route', () => {
        const headers = read('static/_headers')

        expect(headers).toMatch(/^\/\*$/m)
        expect(headers).toMatch(/X-Frame-Options:\s*DENY/i)
        expect(headers).toMatch(/X-Content-Type-Options:\s*nosniff/i)
        expect(headers).toMatch(
            /Referrer-Policy:\s*strict-origin-when-cross-origin/i
        )
        expect(headers).toMatch(/Permissions-Policy:/i)
        expect(headers).toMatch(
            /Strict-Transport-Security:\s*max-age=31536000/i
        )

        const csp = headers.match(/Content-Security-Policy:\s*(.+)/i)
        expect(csp).not.toBeNull()
        expect(csp[1]).toMatch(/default-src 'self'/)
        expect(csp[1]).toMatch(/frame-ancestors 'none'/)
        expect(csp[1]).toMatch(/object-src 'none'/)
    })

    it('redirects legacy /booking and /blog URLs permanently', () => {
        const redirects = read('static/_redirects')

        expect(redirects).toMatch(/^\/booking\s+\/book\s+301$/m)
        expect(redirects).toMatch(/^\/blog\s+\/blogs\s+301$/m)
    })
})

describe('Environment documentation', () => {
    it('ships a committed .env.example with the Contentful variables', () => {
        const example = read('.env.example')
        const gitignore = read('.gitignore')

        expect(example).toMatch(/^CONTENTFUL_SPACE_ID=/m)
        expect(example).toMatch(/^CONTENTFUL_ACCESS_TOKEN=/m)
        expect(gitignore).toMatch(/^!\.env\.example$/m)
    })

    it('documents environment setup in the README', () => {
        const readme = read('README.md')

        expect(readme).toContain('.env.example')
        expect(readme).toContain('CONTENTFUL_SPACE_ID')
        expect(readme).toContain('CONTENTFUL_ACCESS_TOKEN')
    })
})
