import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

import ProductTour from './ProductTour'
import {
    getTourStepForKey,
    initialTourState,
    TOUR_STEPS,
    updateTour,
} from './tourState'

vi.mock('./TourExample', () => ({
    default: ({ step }) =>
        createElement('span', null, `Sample step ${step + 1}`),
}))

describe('product walkthrough', () => {
    it('advances after each completed stage and loops after the fourth', () => {
        let tour = initialTourState

        for (const step of TOUR_STEPS.keys()) {
            expect(tour.step).toBe(step)
            tour = updateTour(tour, { type: 'complete', step })
        }

        expect(tour).toEqual(initialTourState)
    })

    it('ignores completion while paused and continues the same step on resume', () => {
        const paused = updateTour(initialTourState, { type: 'toggle' })
        expect(paused).toEqual({ step: 0, paused: true, preview: false })
        expect(updateTour(paused, { type: 'complete', step: 0 })).toBe(paused)
        expect(updateTour(paused, { type: 'toggle' })).toEqual(initialTourState)
    })

    it('keeps manual selection while paused and ignores completion from the prior stage', () => {
        const paused = updateTour(initialTourState, { type: 'pause' })
        const preview = updateTour(paused, { type: 'select', step: 2 })
        expect(preview).toEqual({ step: 2, paused: true, preview: true })

        const resumed = updateTour(preview, { type: 'toggle' })
        expect(resumed).toEqual({ step: 2, paused: false, preview: false })
        expect(updateTour(resumed, { type: 'complete', step: 0 })).toBe(resumed)
        expect(updateTour(resumed, { type: 'complete', step: 2 }).step).toBe(3)
    })

    it('supports arrow wrapping and Home and End navigation', () => {
        expect(getTourStepForKey('ArrowLeft', 0)).toBe(3)
        expect(getTourStepForKey('ArrowRight', 3)).toBe(0)
        expect(getTourStepForKey('Home', 3)).toBe(0)
        expect(getTourStepForKey('End', 0)).toBe(3)
        expect(getTourStepForKey('Tab', 0)).toBeNull()
    })

    it('renders one selected step and its matching example on initial load', () => {
        const markup = renderToStaticMarkup(createElement(ProductTour))

        expect(markup.match(/role="tab"/g)).toHaveLength(4)
        expect(markup.match(/aria-selected="true"/g)).toHaveLength(1)
        expect(markup).toContain('role="tabpanel"')
        expect(markup).toContain('data-timeline="still"')
        expect(markup).toContain('Sample step 1')
    })
})
