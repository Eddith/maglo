"use client";

import useWallet from "@/services/financial/wallet";
import Image from "next/image";
import clsx from "clsx";

export default function WalletCard() {
  const { data: wallet } = useWallet();

  if (!wallet?.data?.cards) return null;

  return (
    <div className="relative w-full flex justify-center h-[320px]">
      {wallet.data.cards.map((card, index) => (
        <div
          key={card.id}
          className={clsx(
            "absolute w-full max-w-[360px] rounded-2xl shadow-lg overflow-hidden transition-all duration-500",
            index === 0
              ? "z-10 bg-gradient-to-r from-neutral-900 to-neutral-700 text-white"
              : "z-20 translate-y-20 opacity-70 bg-gradient-to-r from-neutral-100 to-white text-black border border-neutral-200"
          )}
        >
          <div className="p-6">
            {/* Üst başlık */}
            <div
              className={clsx(
                "flex items-center justify-between text-sm",
                index === 0 ? "opacity-80" : "text-neutral-600"
              )}
            >
              <span className="font-semibold">Maglo.</span>
              <span>{card.bank}</span>
            </div>

            {/* Chip ve NFC */}
            <div className="flex items-center justify-between mt-6">
              <div className="h-6 w-8 bg-neutral-300 rounded-sm flex items-center justify-center">
                <div
                  className={clsx(
                    "h-3 w-3 rounded-sm",
                    index === 0 ? "bg-blue-400" : "bg-gray-500"
                  )}
                />
              </div>
              <div
                className={clsx(
                  "h-4 w-4 border-[2px] border-current border-r-0 rounded-full",
                  index === 0 ? "opacity-70" : "opacity-40"
                )}
              />
            </div>

            {/* Kart numarası */}
            <p
              className={clsx(
                "mt-6 text-2xl tracking-widest font-semibold",
                index === 0 ? "text-white" : "text-neutral-900"
              )}
            >
              {card.cardNumber}
            </p>

            {/* Alt bilgiler */}
            <div className="mt-6 flex items-center justify-between text-sm">
              <div
                className={clsx(
                  "flex flex-col",
                  index === 0 ? "opacity-80" : "text-neutral-600"
                )}
              >
                <span className="font-medium">{card.cardNumber}</span>
                <span>
                  {card.expiryMonth}/{card.expiryYear.toString().slice(-2)}
                </span>
              </div>

              {/* Kart tipi logosu */}
              {card.type === "visa" && (
                <Image
                  src="/visa.png"
                  alt="VISA"
                  width={40}
                  height={20}
                  className="object-contain"
                />
              )}
              {card.type === "mastercard" && (
                <Image
                  src="/mastercard.png"
                  alt="MasterCard"
                  width={40}
                  height={20}
                  className="object-contain"
                />
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
