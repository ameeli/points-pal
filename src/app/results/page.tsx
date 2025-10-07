"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { creditCards } from "@/data/cards";
import CloudsBackground from "@/components/CloudsBackground";
import Confetti from "@/components/Confetti";

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const airline = searchParams.get("airline") || "";

  // Filter cards that support this airline
  const matchingCards = creditCards
    .filter((card) =>
      card.transferPartners.some(
        (partner) => partner.airline.toLowerCase() === airline.toLowerCase()
      )
    )
    .map((card) => {
      const partner = card.transferPartners.find(
        (p) => p.airline.toLowerCase() === airline.toLowerCase()
      );
      return {
        ...card,
        transferRatio: partner?.ratio || "N/A",
        multiplier: partner?.multiplier || 0,
      };
    })
    .sort((a, b) => {
      // Sort by travel earn rate (higher is better)
      return b.earnRate.travel - a.earnRate.travel;
    });

  if (!airline) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">No airline specified</h1>
          <Button onClick={() => router.push("/")}>Go Back</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-cyan-200 dark:from-purple-900 dark:via-pink-900 dark:to-indigo-900 p-4 md:p-8 relative">
      {matchingCards.length > 0 && <Confetti />}
      <CloudsBackground />
      <div className="max-w-4xl mx-auto space-y-6 relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-pink-300 dark:to-cyan-300 mb-2">
              ✨ Best Cards for {airline} ✨
            </h1>
            <p className="text-purple-700 dark:text-purple-200 font-semibold">
              🎉 {matchingCards.length} card{matchingCards.length !== 1 ? "s" : ""} found
            </p>
          </div>
          <Button variant="outline" onClick={() => router.push("/")} className="border-2 border-purple-400 text-purple-700 hover:bg-purple-100 dark:border-purple-500 dark:text-purple-300 dark:hover:bg-purple-900 font-bold">
            ← Back
          </Button>
        </div>

        {matchingCards.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-gray-600 dark:text-gray-400">
                No credit cards found that transfer to {airline}.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {matchingCards.map((card, index) => (
              <Card key={card.id} className="hover:shadow-2xl transition-all border-4 border-purple-200 dark:border-purple-700 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm hover:scale-[1.02] transform">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-2xl text-purple-800 dark:text-purple-200">
                        {index === 0 && (
                          <Badge className="mr-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold shadow-lg">
                            🏆 Best Match
                          </Badge>
                        )}
                        {card.name}
                      </CardTitle>
                      <CardDescription className="text-base">
                        {card.issuer}
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="text-lg px-3 py-1 bg-gradient-to-r from-purple-200 to-pink-200 dark:from-purple-700 dark:to-pink-700 font-bold">
                      💳 ${card.annualFee}/year
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h3 className="font-semibold text-sm text-purple-600 dark:text-purple-400">
                        ✈️ Transfer to {airline}
                      </h3>
                      <p className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-purple-400 dark:to-pink-400">
                        {card.transferRatio}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-sm text-purple-600 dark:text-purple-400">
                        ⭐ Earn Rates
                      </h3>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Travel:</span>
                          <span className="font-semibold">{card.earnRate.travel}x points</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Dining:</span>
                          <span className="font-semibold">{card.earnRate.dining}x points</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Everything else:</span>
                          <span className="font-semibold">{card.earnRate.general}x points</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t-2 border-purple-200 dark:border-purple-700">
                    <h3 className="font-semibold text-sm text-purple-600 dark:text-purple-400 mb-2">
                      🌍 Other Transfer Partners
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {card.transferPartners
                        .filter((p) => p.airline.toLowerCase() !== airline.toLowerCase())
                        .slice(0, 5)
                        .map((partner) => (
                          <Badge key={partner.airline} variant="outline" className="border-2 border-purple-300 dark:border-purple-600 text-purple-700 dark:text-purple-300 font-semibold">
                            {partner.airline}
                          </Badge>
                        ))}
                      {card.transferPartners.length > 6 && (
                        <Badge variant="outline" className="border-2 border-purple-300 dark:border-purple-600 text-purple-700 dark:text-purple-300 font-semibold">
                          +{card.transferPartners.length - 6} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-cyan-200 dark:from-purple-900 dark:via-pink-900 dark:to-indigo-900 flex items-center justify-center">
        <div className="text-2xl font-bold text-purple-700 dark:text-purple-200">Loading...</div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
}
