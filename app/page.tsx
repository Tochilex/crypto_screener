import DataTable from '@/components/DataTable'
import CoinOverview from '@/components/home/CoinOverview';
import TrendingCoins from '@/components/home/TrendingCoins';
import { Suspense } from 'react';





const page = async () => {
  

  return (
    <main className='main-container'>
      <section className='home-grid'>
        <Suspense fallback={<div>Loading Overview...</div>}>
          <CoinOverview />
        </Suspense>
        
        <Suspense fallback={<div>Loading Trending...</div>}>
          <TrendingCoins />
        </Suspense>

        <p>Trending Coins</p>
        <DataTable data={[]} columns={ [{ header: 'Name'}, { header: 'Price'}] } />
      </section>

      <section className='mt-7 w-full space-y-4'>
        <p>Categories</p>
      </section>
    </main>
  )
}

export default page