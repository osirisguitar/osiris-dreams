import Link from 'next/link'

export const MadeByHumans = () => (
  <aside className='absolute top-0 left-0 z-[5] h-[200px] w-[200px] overflow-hidden'>
    <p className='absolute top-[62px] left-[-60px] flex h-[35px] w-[280px] -rotate-45 items-center justify-center bg-green-800 font-pocketCalculator text-[23px] leading-none font-semibold whitespace-nowrap text-white'>
      <Link
        href='https://www.youtube.com/watch?v=3pLcgxwPfS0&list=PLezFbapkQgzw'
        target='_blank'
      >
        MADE BY HUMANS
      </Link>
    </p>
  </aside>
)
