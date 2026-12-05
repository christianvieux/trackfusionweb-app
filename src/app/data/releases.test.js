import { describe, expect, it } from 'vitest'

import packageMetadata from '../../../package.json'
import lockfile from '../../../package-lock.json'
import {
    APP_VERSION,
    CURRENT_RELEASE,
    NEXT_RELEASE,
    RELEASES,
    RELEASE_NOTE_TYPES,
} from './releases'

const workingRoutes = new Set(['/changelog', '/feed', '/home', '/how-it-works'])

describe('release data', () => {
    it('keeps the build aligned with the package metadata and newest entry', () => {
        expect(APP_VERSION).toBe(packageMetadata.version)
        expect(lockfile.version).toBe(APP_VERSION)
        expect(lockfile.packages[''].version).toBe(APP_VERSION)
        expect(RELEASES[0].version).toBe(APP_VERSION)
        expect(APP_VERSION).toMatch(/^\d+\.\d+\.\d+$/)
    })

    it('uses supported note categories and known application routes', () => {
        RELEASES.forEach((release) => {
            expect(release.summary.trim().length).toBeGreaterThan(0)

            release.notes.forEach((note) => {
                expect(RELEASE_NOTE_TYPES).toContain(note.type)
                expect(note.area.trim().length).toBeGreaterThan(0)

                if (note.link) {
                    expect(workingRoutes.has(note.link.href)).toBe(true)
                    expect(note.link.label.trim().length).toBeGreaterThan(0)
                }
            })
        })
    })

    it('identifies the verified current release separately from the upcoming build', () => {
        expect(CURRENT_RELEASE).toBe(RELEASES[1])
        expect(CURRENT_RELEASE.version).toBe('1.0.1')
        expect(NEXT_RELEASE).toBe(RELEASES[0])
        expect(NEXT_RELEASE.notes).toContainEqual(
            expect.objectContaining({
                area: 'Home page',
                link: { label: 'Open the home page', href: '/home' },
            })
        )
        expect(
            RELEASES.map(({ version, status, date }) => ({
                version,
                status,
                date,
            }))
        ).toEqual([
            { version: '1.1.0', status: 'unreleased', date: null },
            { version: '1.0.1', status: undefined, date: '2026-11-10' },
            { version: '1.0.0', status: undefined, date: '2026-11-06' },
        ])

        RELEASES.slice(1).forEach((release) => {
            expect(release.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        })
    })
})
