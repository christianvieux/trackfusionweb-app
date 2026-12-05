import { memo } from 'react'
import { Button, Chip, ProgressBar } from '@heroui/react'
import { Check, Copy, Pause, Upload } from 'lucide-react'

import AuthPasswordField from '../components/Auth/AuthPasswordField'
import AuthTextField from '../components/Auth/AuthTextField'
import HeartIcon from '../components/Icons/HeartIcon'
import PlayButton from '../components/PlayButton'
import TrackCard from '../components/TrackCard'
import AttributeChip from '../components/TrackList/components/AttributeChip'
import SearchInput from '../components/TrackList/components/SearchInput'
import { UploadDropZone } from '../components/Upload/FileUploadField'
import { formatDuration } from '../utils/audio'
import styles from './home.module.css'

const sampleCreator = { id: 101, username: 'Sample creator' }
const sampleTracks = [
    {
        id: 'demo-slam',
        name: 'Door Slam, Heavy',
        category: 'Sound effect',
        length: 2,
    },
    {
        id: 'demo-intro',
        name: 'Intro Line, Warm',
        category: 'Voiceover',
        length: 18,
    },
    {
        id: 'demo-creak',
        name: 'Door Creak, Slow',
        category: 'Sound effect',
        length: 7,
    },
    {
        id: 'demo-night',
        name: 'Night Drive',
        category: 'Instrumental',
        length: 188,
    },
].map((track) => ({ ...track, creator_id: sampleCreator.id }))
const sampleTrack = sampleTracks[0]
const categoryOptions = ['Sound effect', 'Voiceover', 'Podcast', 'Music']

function Reveal({ at, children }) {
    return (
        <div className={styles.reveal} style={{ '--cue': `${at}s` }}>
            {children}
        </div>
    )
}

function ExampleProgress({ label, at, fill = 1 }) {
    return (
        <ProgressBar
            value={fill * 100}
            aria-label={label}
            className={styles.exampleProgress}
        >
            <ProgressBar.Track>
                <ProgressBar.Fill
                    className={styles.progressFill}
                    style={{ '--cue': `${at}s` }}
                />
            </ProgressBar.Track>
        </ProgressBar>
    )
}

function AccountExample() {
    return (
        <div className={styles.form}>
            <Reveal at={0.3}>
                <AuthTextField
                    label="Email"
                    name="tour-email"
                    type="email"
                    value="you@example.com"
                    isReadOnly
                    reserveErrorSpace={false}
                    trailingContent={
                        <span
                            className={`${styles.reveal} ${styles.confirmation}`}
                            style={{ '--cue': '1.2s' }}
                        >
                            <Check size={13} /> Verified
                        </span>
                    }
                />
            </Reveal>
            <Reveal at={1.6}>
                <AuthTextField
                    label="Username"
                    name="tour-username"
                    value="sound_maker"
                    isReadOnly
                    reserveErrorSpace={false}
                />
            </Reveal>
            <Reveal at={2.4}>
                <AuthPasswordField
                    label="Password"
                    name="tour-password"
                    value="sample-pass"
                    autoComplete="off"
                    showVisibilityToggle={false}
                    isReadOnly
                    reserveErrorSpace={false}
                />
            </Reveal>
            <Reveal at={3.1}>
                <Button
                    type="button"
                    fullWidth
                    className={styles.primaryAction}
                >
                    Create account
                </Button>
            </Reveal>
        </div>
    )
}

function UploadExample() {
    return (
        <div className={styles.form}>
            <Reveal at={0.2}>
                <UploadDropZone
                    label="Drop an audio file here"
                    icon={<Upload size={17} />}
                    className={styles.dropZone}
                />
            </Reveal>
            <Reveal at={0.9}>
                <div className={styles.uploadProgress}>
                    <span>
                        door-slam-heavy.wav ·{' '}
                        {formatDuration(sampleTrack.length)}
                    </span>
                    <ExampleProgress label="Sample upload progress" at={1} />
                </div>
            </Reveal>
            <Reveal at={2.4}>
                <AuthTextField
                    label="Title"
                    name="tour-title"
                    value={sampleTrack.name}
                    isReadOnly
                    reserveErrorSpace={false}
                />
            </Reveal>
            <Reveal at={3}>
                <p className={styles.fieldLabel}>Category</p>
                <div className={styles.chips}>
                    {categoryOptions.map((category) => (
                        <AttributeChip
                            key={category}
                            attribute={category}
                            size="sm"
                            className={
                                category === sampleTrack.category
                                    ? ''
                                    : styles.inactiveChip
                            }
                        />
                    ))}
                </div>
            </Reveal>
            <Reveal at={3.6}>
                <p className={styles.fieldLabel}>Visibility</p>
                <div className={styles.chips}>
                    <Chip size="sm" className={styles.activeChip}>
                        Public
                    </Chip>
                    <Chip
                        size="sm"
                        variant="tertiary"
                        className={styles.optionChip}
                    >
                        Private
                    </Chip>
                </div>
            </Reveal>
        </div>
    )
}

function ExampleTrackRow({ track, current = false, favorite = false }) {
    return (
        <div
            className={`track-row-item ${styles.trackRow} ${current ? `is-current ${styles.selectedTrack}` : ''}`}
        >
            <PlayButton size="sm" label={track.name} />
            <TrackCard
                track={track}
                creator={sampleCreator}
                subtitle={`${track.category} · ${sampleCreator.username}`}
            />
            {favorite ? (
                <HeartIcon className={styles.favorite} aria-hidden="true" />
            ) : (
                <span className={styles.duration}>
                    {formatDuration(track.length)}
                </span>
            )}
        </div>
    )
}

function ListenExample() {
    return (
        <div className={styles.listen}>
            <div className={styles.filters}>
                <SearchInput value="door" readOnly className={styles.typing} />
                <div className={styles.chips}>
                    <Chip
                        size="sm"
                        variant="tertiary"
                        className={styles.optionChip}
                    >
                        All
                    </Chip>
                    <AttributeChip
                        attribute="Sound effects"
                        size="sm"
                        className={styles.selectedFilter}
                    />
                    <AttributeChip
                        attribute="Voiceovers"
                        size="sm"
                        className={styles.inactiveChip}
                    />
                    <AttributeChip
                        attribute="Music"
                        size="sm"
                        className={styles.inactiveChip}
                    />
                </div>
            </div>
            <div className={styles.sampleRows}>
                {sampleTracks.map((track) => (
                    <div
                        key={track.id}
                        className={
                            track.category !== sampleTrack.category
                                ? styles.filteredRow
                                : undefined
                        }
                    >
                        <div>
                            <ExampleTrackRow
                                track={track}
                                current={track === sampleTrack}
                            />
                        </div>
                    </div>
                ))}
            </div>
            <div className={styles.player}>
                <Reveal at={3}>
                    <div className={styles.playerControls}>
                        <Pause size={15} className="shrink-0 text-success" />
                        <span className="min-w-0 truncate">
                            {sampleTrack.name}
                        </span>
                        <ExampleProgress
                            label="Sample playback progress"
                            at={3.1}
                            fill={0.9}
                        />
                        <span className={styles.duration}>0:01</span>
                    </div>
                </Reveal>
            </div>
        </div>
    )
}

function ShareExample() {
    return (
        <div className={styles.form}>
            <Reveal at={0.3}>
                <ExampleTrackRow track={sampleTrack} favorite />
            </Reveal>
            <Reveal at={2}>
                <Button fullWidth type="button" variant="outline">
                    <Copy size={15} /> Copy direct link
                </Button>
            </Reveal>
            <Reveal at={3}>
                <p className={styles.confirmation}>
                    <Check size={15} /> Link copied
                </p>
            </Reveal>
        </div>
    )
}

const examples = [AccountExample, UploadExample, ListenExample, ShareExample]

export default memo(function TourExample({ step }) {
    const Example = examples[step]

    return (
        <div className={styles.scene} inert aria-hidden="true">
            <Example />
        </div>
    )
})
