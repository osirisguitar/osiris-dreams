'use client'
import Image from 'next/image'
import { SomePromo } from './components/somePromo'
import { SongPromo } from './components/songPromo'
import { Heading } from './components/heading'
import { useContext } from 'react'
import { playlist, songsAndAlbums } from './data/songsAndAlbums'
import { PlayerContext } from './components/playerContext'
import { push } from '@socialgouv/matomo-next'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'
import { EffectCoverflow, Autoplay } from 'swiper/modules'
import { Song } from './common/types'
import { TrackList } from './components/trackList'

export default function Home() {
  const { setSong } = useContext(PlayerContext)

  const playSong = (song: Song) => {
    push(['trackEvent', 'preview', song.name])
    setSong(song)
  }

  return (
    <>
      <style>
        {`
.swiper {
  z-index: 0;
}`}
      </style>
      <div className='lg:max-w-5xl max-w-[70%] items-center justify-between font-mono text-sm lg:flex lg:pt-5'>
        <Link href='/'>
          <Image
            src='/osiris-dreams-logo.png'
            alt='OSIRIS DREAMS'
            className='drop-shadow-sm p-3 pt-[65px] md:pt-3'
            style={{ filter: 'drop-shadow(5px 5px 10px #000000)' }}
            width={400}
            height={350}
            priority
            loading='eager'
          />
        </Link>
      </div>

      <Heading text='Cinematic Synthwave from Sweden' style='h2' />

      <Heading
        id='start-here'
        text='Start here'
        style='h1'
        css='lg:pt-[50px]'
      />

      <div className='font-[pocket-calculator] uppercase text-green-300 flex flex-col items-center justify-center w-[90%] max-w-[800px] text-xl md:text-3xl'>
        <Link
          href='https://open.spotify.com/playlist/4kdun6K9M85drTaCFFyRiF'
          className='flex items-center min-w-0 break-words'
          target='_blank'
          onClick={() => {
            push(['trackEvent', 'service', 'spotify'])
          }}
        >
          <Image
            alt='spotify'
            src={'/spotify-icon.svg'}
            width={40}
            height={40}
            className='w-[40px] h-auto shrink-0 song-promo-service-icon mr-4'
          />
          <span className='min-w-0'>
            This is OSIRIS DREAMS - curated Spotify playlist
          </span>
        </Link>
        <Link
          href='https://www.youtube.com/watch?v=jIb7yCIzHvE&list=PLQGymPL65lesEckXgmpJOpnH3jjmRmTa_'
          className='flex items-center min-w-0 break-words'
          target='_blank'
          onClick={() => {
            push(['trackEvent', 'service', 'youtube'])
          }}
        >
          <Image
            alt='youtube'
            src={'/youtube-icon.svg'}
            width={40}
            height={40}
            className='w-[40px] h-auto shrink-0 song-promo-service-icon mr-4'
          />
          <span className='min-w-0'>Start here - curated Youtube playlist</span>
        </Link>
      </div>

      <div className='relative w-[90%] max-w-[800px] h-0 pb-[min(50.625%,450px)] mt-5'>
        <iframe
          className='absolute top-0 left-0 w-full h-full'
          src='https://www.youtube.com/embed/su3j1V_50Wc'
          allow='accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
          allowFullScreen
        ></iframe>
      </div>

      <Heading
        id='songs-albums'
        text='Latest Release - Alterverse'
        style='h1'
        css='lg:pt-[50px]'
      />
      <div className='flex gap-4 border-solid p-3 border-2 border-green-400'>
        <Link href='/albums/alterverse' className='shrink-0 max-lg:hidden'>
          <Image
            src={
              '/' +
              songsAndAlbums['age-of-anomalies'].albumCover +
              '-album-cover.png'
            }
            alt='Alterverse album cover'
            priority
            className='h-[400px] w-[400px]'
            width={400}
            height={400}
          />
        </Link>

        <TrackList
          songs={Object.values(songsAndAlbums).filter(
            (song) => song.albumCover === 'alterverse',
          )}
          onPlay={playSong}
        />
      </div>

      <Heading id='songs-albums' text='Songs' style='h1' css='lg:pt-[50px]' />
      <div className='lg:max-w-5xl max-w-[90%]'>
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          coverflowEffect={{
            rotate: 40,
            stretch: 50,
            depth: 150,
            modifier: 1,
            slideShadows: true,
          }}
          autoplay={{ delay: 2000 }}
          pagination={{ clickable: true }}
          modules={[EffectCoverflow, Autoplay]}
          className='mySwiper z-0'
        >
          {playlist.map((song) => {
            return (
              <SwiperSlide
                key={song.id}
                style={{
                  width: '80vw',
                  maxWidth: 300,
                  height: 'auto',
                }}
              >
                <SongPromo song={song} onPlay={playSong} />
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>

      <Heading
        id='stream'
        text='Streaming Services'
        style='h1'
        css='lg:pt-[50px]'
      />

      <div className='mb-4 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:text-left'>
        <SomePromo
          logo='/spotify-icon.svg'
          heading='Spotify'
          body='Song streaming - follow me!'
          link='https://open.spotify.com/artist/0WyMlVGSisImMQOxmsnsl4'
        />
        <SomePromo
          logo='/youtube-icon.svg'
          heading='YouTube'
          body='Songs with music videos - subscribe!'
          link='https://www.youtube.com/@osiris-dreams?sub_confirmation=1'
        />
        <SomePromo
          logo='/bandcamp-icon.svg'
          heading='Bandcamp'
          body='Free song streaming'
          link='https://osirisdreams.bandcamp.com/'
        />
        <SomePromo
          logo='/funkwhale-icon.svg'
          heading='Open Audio'
          body='Free song streaming'
          link='https://open.audio/channels/osirisdreams'
        />
      </div>

      <Heading id='buy' text='Music Stores' style='h1' css='lg:pt-[50px]' />

      <div className='mb-4 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:text-left'>
        <SomePromo
          logo='/subvert-icon.svg'
          heading='Subvert.fm'
          body='Cooperatively owned marketplace, DRM free'
          link='https://www.subvert.fm/osiris-dreams'
        />
        <SomePromo
          logo='/bandcamp-icon.svg'
          heading='Bandcamp'
          body='Buy DRM-free songs for download'
          link='https://osirisdreams.bandcamp.com/'
        />
        <SomePromo
          logo='/applemusic-icon.svg'
          heading='Apple Music'
          body='Buy songs'
          link='https://music.apple.com/artist/osiris-dreams/1656218279?app=itunes'
        />
      </div>

      <Heading
        id='social-media'
        text='Social Media'
        style='h1'
        css='lg:pt-[50px]'
      />
      <div className='mb-4 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 sm:grid-cols-2 lg:grid-cols-4 lg:text-left'>
        <SomePromo
          logo='/tiktok-icon.svg'
          heading='TikTok'
          body='You can use my songs in your videos'
          link='https://www.tiktok.com/@osiris.dreams'
        />
        <SomePromo
          logo='/instagram-icon.svg'
          heading='Instagram'
          body='You can use my songs in your videos'
          link='https://instagram.com/osirisdreams'
        />
        <SomePromo
          logo='/threads-icon.svg'
          heading='Threads'
          body="Let's talk!"
          link='https://threads.net/osirisdreams'
        />
        <SomePromo
          logo='/mastodon-icon.svg'
          heading='Mastodon'
          body="Let's talk!"
          link='https://mastodon.nu/@osiris'
        />
      </div>

      <Heading id='contact' text='Contact' style='h1' css='lg:pt-[50px]' />
      <div className='font-mono mt-3 mb-10'>
        Email:{' '}
        <Link href='mailto:osiris@osirisdreams.com'>
          osiris@osirisdreams.com
        </Link>
        <br />
        Mastodon:{' '}
        <Link rel='me' target='_blank' href='https://mastodon.nu/@osiris'>
          @osiris@mastodon.nu
        </Link>
        <br />
        Unstream:{' '}
        <Link target='_blank' href='https://unstream.stream/a/osiris-dreams'>
          OSIRIS DREAMS
        </Link>
      </div>
    </>
  )
}
