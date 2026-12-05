'use client'

import { useCallback, useEffect, useState } from 'react'

import { CURRENT_RELEASE } from '../data/releases'
import {
    initializeReleaseStatus,
    markReleaseViewed,
    RELEASE_VIEW_EVENT,
    RELEASE_VIEW_STORAGE_KEY,
} from '../utils/releaseStatus'

export default function useReleaseStatus() {
    const [hasUnreadRelease, setHasUnreadRelease] = useState(false)

    useEffect(() => {
        function syncReleaseStatus() {
            setHasUnreadRelease(
                initializeReleaseStatus(window.localStorage, CURRENT_RELEASE)
            )
        }

        function handleStorage(event) {
            if (event.key === RELEASE_VIEW_STORAGE_KEY) syncReleaseStatus()
        }

        syncReleaseStatus()
        window.addEventListener(RELEASE_VIEW_EVENT, syncReleaseStatus)
        window.addEventListener('storage', handleStorage)

        return () => {
            window.removeEventListener(RELEASE_VIEW_EVENT, syncReleaseStatus)
            window.removeEventListener('storage', handleStorage)
        }
    }, [])

    const markLatestReleaseViewed = useCallback(() => {
        markReleaseViewed(window.localStorage, CURRENT_RELEASE)
        setHasUnreadRelease(false)
        window.dispatchEvent(new Event(RELEASE_VIEW_EVENT))
    }, [])

    return { hasUnreadRelease, markLatestReleaseViewed }
}
