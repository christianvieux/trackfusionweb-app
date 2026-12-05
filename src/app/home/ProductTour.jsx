'use client'

import { useId, useReducer, useRef, useSyncExternalStore } from 'react'
import { Pause, Play } from 'lucide-react'

import TourExample from './TourExample'
import {
    getTourStepForKey,
    initialTourState,
    TOUR_STEPS,
    updateTour,
} from './tourState'
import styles from './home.module.css'

const motionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToMotionPreference(onChange) {
    const preference = window.matchMedia(motionQuery)
    preference.addEventListener('change', onChange)
    return () => preference.removeEventListener('change', onChange)
}

function prefersReducedMotion() {
    return window.matchMedia(motionQuery).matches
}

function useStaticExample() {
    // Start the timeline only after hydration so its completion event is handled.
    return useSyncExternalStore(
        subscribeToMotionPreference,
        prefersReducedMotion,
        () => true
    )
}

export default function ProductTour({ children }) {
    const [{ step, paused, preview }, dispatch] = useReducer(
        updateTour,
        initialTourState
    )
    const staticExample = useStaticExample()
    const playback = paused ? 'paused' : 'running'
    const tabRefs = useRef([])
    const id = useId()
    const tabId = (index) => `${id}-step-${index}`
    const panelId = `${id}-example`
    const ToggleIcon = paused ? Play : Pause

    function handleStepKeyDown(event, index) {
        const nextStep = getTourStepForKey(event.key, index)
        if (nextStep === null) return

        event.preventDefault()
        dispatch({ type: 'select', step: nextStep })
        tabRefs.current[nextStep]?.focus()
    }

    return (
        <div
            className={styles.tour}
            data-timeline={staticExample || preview ? 'still' : playback}
        >
            <div className={styles.hero}>
                {children}

                <div
                    className={styles.window}
                    aria-label="Product walkthrough"
                    role="group"
                >
                    <div className={styles.windowHeader}>
                        <span className={styles.exampleLabel}>Example</span>
                        <span className={styles.stepCount}>
                            Step {step + 1} of {TOUR_STEPS.length}
                        </span>
                        <button
                            type="button"
                            className={styles.tourToggle}
                            disabled={staticExample}
                            aria-label={
                                paused
                                    ? 'Resume walkthrough'
                                    : 'Pause walkthrough'
                            }
                            onClick={() => dispatch({ type: 'toggle' })}
                        >
                            <ToggleIcon aria-hidden="true" size={14} />
                            {paused ? 'Play' : 'Pause'}
                        </button>
                    </div>
                    <div
                        id={panelId}
                        role="tabpanel"
                        aria-labelledby={tabId(step)}
                        className={styles.example}
                    >
                        <p className="sr-only">{TOUR_STEPS[step].example}</p>
                        <TourExample key={step} step={step} />
                    </div>
                </div>
            </div>

            <div
                className={styles.steps}
                role="tablist"
                aria-label="Walkthrough steps"
                onFocus={(event) => {
                    if (
                        !staticExample &&
                        event.target.matches(':focus-visible')
                    ) {
                        dispatch({ type: 'pause' })
                    }
                }}
            >
                {TOUR_STEPS.map(({ title, description }, index) => (
                    <button
                        key={title}
                        ref={(element) => {
                            tabRefs.current[index] = element
                        }}
                        id={tabId(index)}
                        type="button"
                        role="tab"
                        aria-selected={step === index}
                        aria-controls={panelId}
                        aria-labelledby={`${tabId(index)}-title`}
                        aria-describedby={`${tabId(index)}-description`}
                        tabIndex={step === index ? 0 : -1}
                        className={styles.step}
                        onClick={() =>
                            dispatch({ type: 'select', step: index })
                        }
                        onKeyDown={(event) => handleStepKeyDown(event, index)}
                    >
                        <span className={styles.progress} aria-hidden="true">
                            {step === index && (
                                <span
                                    className={styles.stepFill}
                                    onAnimationEnd={() => {
                                        if (!staticExample) {
                                            dispatch({
                                                type: 'complete',
                                                step: index,
                                            })
                                        }
                                    }}
                                />
                            )}
                        </span>
                        <span className={styles.stepNumber} aria-hidden="true">
                            0{index + 1}
                        </span>
                        <strong id={`${tabId(index)}-title`}>{title}</strong>
                        <span id={`${tabId(index)}-description`}>
                            {description}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    )
}
