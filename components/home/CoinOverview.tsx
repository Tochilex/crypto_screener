import { fetcher } from '@/lib/coingecko.actions'
import { formatCurrency } from '@/lib/utils'
import Image from 'next/image'
import React from 'react'

const CoinOverview = async () => {
    const coin = await fetcher<CoinDetailsData>('/coins/bitcoin', {
    dex_pair_format: 'symbol'
  }, 3600)

  return (
    <div id='coin-overview'>
              <div className='header'>
                <Image src={coin.image.large} width={56} height={56} alt={coin.name} />
                <div className='info'>
                  <p>{coin.name} / {coin.symbol.toUpperCase()}</p>
                  <h1>{formatCurrency(coin.market_data.current_price.usd)}</h1>
                </div>
              </div>
            </div>
  )
}

export default CoinOverview