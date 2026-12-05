import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

import { NEXT_RELEASE, RELEASES } from '../../data/releases'
import ReleaseAccordion from './ReleaseAccordion'
import ReleaseNotesList, { groupReleaseNotes } from './ReleaseNotesList'

vi.mock('../../data/releases', async (importOriginal) => ({
    ...(await importOriginal()),
    NEXT_RELEASE: {
        version: '1.2.0',
        status: 'unreleased',
        date: null,
        title: 'Upcoming update',
        summary: 'Updates planned for the next release.',
        notes: [],
    },
}))

describe('release presentation', () => {
    it.each(['page', 'popover'])(
        'opens the verified current release in the %s',
        (variant) => {
            const markup = renderToStaticMarkup(
                createElement(ReleaseAccordion, {
                    releases: RELEASES,
                    name: 'release-test',
                    variant,
                })
            )

            expect(markup.match(/<details/g)).toHaveLength(3)
            expect(markup.match(/ open=""/g)).toHaveLength(1)
            const [, current] = markup.split('<details')
            expect(current).toContain('id="release-1-1-0"')
            expect(current).toContain('dateTime="2026-12-05"')
            expect(current).toContain(' open=""')
            expect(current).toContain('Current</span>')
            expect(markup).toContain('id="release-1-0-1"')
            expect(markup).toContain('id="release-1-0-0"')
            expect(markup).toContain('name="release-test"')
        }
    )

    it('labels an unreleased build as next and keeps the published release current', () => {
        const markup = renderToStaticMarkup(
            createElement(ReleaseAccordion, {
                releases: [NEXT_RELEASE, ...RELEASES],
                name: 'release-test',
            })
        )
        const [, upcoming, current] = markup.split('<details')

        expect(upcoming).toContain('id="release-1-2-0"')
        expect(upcoming).toContain('Unreleased')
        expect(upcoming).toContain('>Next</span>')
        expect(upcoming).not.toContain(' open=""')
        expect(current).toContain('id="release-1-1-0"')
        expect(current).toContain(' open=""')
        expect(current).toContain('Current</span>')
    })

    it('groups changes in New, Improved, Fixed order with area labels', () => {
        const notes = [...RELEASES[1].notes, ...RELEASES[0].notes]
        const groups = groupReleaseNotes(notes)
        const markup = renderToStaticMarkup(
            createElement(ReleaseNotesList, { notes })
        )

        expect(groups.map((group) => group.label)).toEqual([
            'New',
            'Improved',
            'Fixed',
        ])
        expect(markup).toContain('Whole site')
        expect(markup).toContain('Home page')
        expect(markup.indexOf('New')).toBeLessThan(markup.indexOf('Improved'))
        expect(markup.indexOf('Improved')).toBeLessThan(markup.indexOf('Fixed'))
    })
})
