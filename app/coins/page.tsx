import CoinsPagination from "@/components/CoinsPagination";
import DataTable from "@/components/DataTable";
import { fetcher } from "@/lib/coingecko.actions";
import { cn, formatCurrency, formatPercentage } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";

import Image from "next/image";
import Link from "next/link";

const Coins = async ({ searchParams }: NextPageProps) => {
  const { page } = await searchParams;

  const currentPage = Number(page) || 1;
  const perPage = 10;

  let allCoins;

  try {
    allCoins = await fetcher<CoinMarketData[]>(
      "/coins/markets",
      { vs_currency: 'usd' },
      86400
    );
  } catch (error) {
    console.error("Error fetching coins data:", error);
    return (
      <p className="text-red-500">
        Failed to load coins data. Please try again later.
      </p>
    );
  }
  //const allCoins = await fetcher<CoinMarketData[]>("/coins/markets");

  const columns: DataTableColumn<CoinMarketData>[] = [
    {
      header: "Rank",
      cellClassName: "rank-cell",
      cell: (coin) => coin.market_cap_rank,
    },
    {
      header: "Token",
      cellClassName: "token-cell",
      cell: (coin) => {
        return (
          <Link
            href={`/coins/${coin.id}`}
            className="flex items-center space-x-3"
          >
            <Image src={coin.image} alt={coin.name} width={36} height={36} />
            <p>
              {coin.name} ({coin.symbol.toUpperCase()})
            </p>
          </Link>
        );
      },
    },
    {
      header: "Price",
      cellClassName: "price-cell",
      cell: (coin) => formatCurrency(coin.current_price),
    },
    {
      header: "24h change",
      cellClassName: "change-cell",
      cell: (coin) => {
        const isTrendingUp = coin.price_change_percentage_24h > 0;

        return (
          <div
            className={cn(
              "change-cell",
              isTrendingUp ? "text-green-500" : "text-red-500",
            )}
          >
            <p className="flex items-center">
              {formatPercentage(coin.price_change_percentage_24h)}
              {isTrendingUp ? (
                <TrendingUp width={16} height={16} />
              ) : (
                <TrendingDown width={16} height={16} />
              )}
            </p>
          </div>
        );
      },
    },
    {
      header: "Market Cap",
      cellClassName: "market-cap-cell",
      cell: (coin) => formatCurrency(coin.market_cap),
    },
  ];

  const hasMorepages = allCoins.length === perPage;

  const estimatedTotalPages = currentPage >= 100 ? Math.ceil(currentPage / 100) * 100 + 100 : 100;



  return (
    <main id='coins-page'>
    <div className='content'>
       <h4>All Coins</h4>

       <DataTable
        columns={columns}
        data={allCoins}
          rowKey={(coin) => coin.id}
          tableClassName="coins-table"
        />

       <CoinsPagination 
          currentPage={currentPage} 
          totalPages={estimatedTotalPages} 
          hasMorepages={hasMorepages}/>
      </div>
    </main>
  );
};

export default Coins;
