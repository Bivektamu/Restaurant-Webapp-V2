/**
 * @jest-environment node
 */
const pkg = require('../package.json')

describe('Package identity', () => {
    it('no longer carries the Gatsby starter identity', () => {
        expect(pkg.name).toBe('restaurant-webapp-v2')
        expect(pkg.description).not.toMatch(/starter/i)
        expect(pkg.author).toBe('Bivek Jang Gurung')
        expect(pkg.repository.url).toBe(
            'https://github.com/Bivektamu/Restaurant-Webapp-V2.git'
        )
        expect(pkg.bugs.url).toBe(
            'https://github.com/Bivektamu/Restaurant-Webapp-V2/issues'
        )
    })
})
