import { Song } from '../common/types'
import Image from 'next/image'
import { TrackList } from './trackList'
import Link from 'next/link'

export const Album = ({
  songs,
  albumName,
  albumTitle,
  onPlay,
}: {
  songs: Song[]
  albumName: string
  albumTitle: string
  onPlay?: (song: Song) => void
}) => {
  return (
    <div className='flex gap-4 border-solid p-3 border-2 border-green-400 w-full'>
      <Link
        href={'/albums/' + albumName}
        className='shrink-0 self-start max-md:hidden'
      >
        <Image
          src={'/' + albumName + '-album-cover.png'}
          alt={albumTitle + ' album cover'}
          priority
          className='h-[300px] w-[300px]'
          width={300}
          height={300}
        />
      </Link>
      <TrackList songs={songs} onPlay={onPlay} />
    </div>
  )
}
