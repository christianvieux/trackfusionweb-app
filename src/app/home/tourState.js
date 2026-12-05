export const TOUR_STEPS = [
    {
        title: 'Create an account',
        description: 'Verify your email and choose a username and password.',
        example:
            'The sample account verifies its email, enters a username, and sets a password.',
    },
    {
        title: 'Upload any audio',
        description:
            'Add a file, track details, and public or private visibility.',
        example:
            'A sample WAV file uploads, gets a title and category, and is set to Public.',
    },
    {
        title: 'Search, filter & play',
        description:
            'Find public audio by category, then listen in the shared player.',
        example:
            'A search for door narrows to sound effects, then the player starts a sample track.',
    },
    {
        title: 'Save & share',
        description: 'Favorite audio and copy direct links to share.',
        example: 'The heart fills in and a Link copied confirmation appears.',
    },
]

export const initialTourState = {
    step: 0,
    paused: false,
    preview: false,
}

export function getTourStepForKey(key, step) {
    const last = TOUR_STEPS.length - 1

    switch (key) {
        case 'ArrowRight':
            return step === last ? 0 : step + 1
        case 'ArrowLeft':
            return step === 0 ? last : step - 1
        case 'Home':
            return 0
        case 'End':
            return last
        default:
            return null
    }
}

export function updateTour(state, action) {
    switch (action.type) {
        case 'select':
            if (action.step === state.step) return state

            // A manual jump while paused shows the completed example.
            return { ...state, step: action.step, preview: state.paused }
        case 'toggle':
            return { ...state, paused: !state.paused, preview: false }
        case 'pause':
            return state.paused ? state : { ...state, paused: true }
        case 'complete':
            if (state.paused || action.step !== state.step) return state

            return {
                ...state,
                step: getTourStepForKey('ArrowRight', state.step),
            }
        default:
            return state
    }
}
