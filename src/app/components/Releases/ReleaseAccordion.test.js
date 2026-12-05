import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { RELEASES } from '../../data/releases'
import ReleaseAccordion from './ReleaseAccordion'
import ReleaseNotesList, { groupReleaseNotes } from './ReleaseNotesList'

describe('release presentation', () => {
    it.each(['page', 'popover'])(
        'opens the verified current release and labels the next build in the %s',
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
            const [, upcoming, current] = markup.split('<details')
            expect(upcoming).toContain('id="release-1-1-0"')
            expect(upcoming).toContain('Unreleased')
            expect(upcoming).toContain('>Next</span>')
            expect(upcoming).not.toContain(' open=""')
            expect(current).toContain('id="release-1-0-1"')
            expect(current).toContain(' open=""')
            expect(current).toContain('Current</span>')
            expect(markup).toContain('id="release-1-0-0"')
            expect(markup).toContain('name="release-test"')
        }
    )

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
