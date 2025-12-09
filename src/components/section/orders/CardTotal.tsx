import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IDepositItem, IDepositWithItems } from "@/types/firebase";
import { Button } from "@/components/ui/button";
import { CheckIcon } from "lucide-react";

interface CardTotalProps {
  data: IDepositWithItems[];
  isOrderOpen: boolean;
  orderName: string;
}

const CardTotal: React.FC<CardTotalProps> = ({
  data,
  isOrderOpen,
  orderName,
}) => {
  const [total, setTotal] = useState<number>(0);
  const [list, setList] = useState<IDepositItem[]>([]);

  const whatsappMessage = useMemo(() => {
    return `${list.map((l) => `- ${l.name} - ${l.qty}`).join("%0A")}`;
  }, [list]);

  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    const content = `${orderName}\n\n${data
      .map((l, index) => {
        return `${index + 1}. ${l.name}\n${l.items
          .map((i) =>
            `- ${i.name} (x${i.qty}) - Rp ${(
              i.qty * i.price
            ).toLocaleString()}`.trim()
          )
          .join("\n")}`;
      })
      .join("\n \n")}`;
    navigator.clipboard.writeText(content);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 5000);
  };

  useEffect(() => {
    if (!Array.isArray(data) || data.length === 0) return;

    // Ubah items dari object → array + flatten
    const allItems: IDepositItem[] = data.flatMap((d) => {
      if (!d.items) return [];

      if (!Array.isArray(d.items) && typeof d.items === "object") {
        return Object.values(d.items);
      }

      return d.items;
    });

    // Group by name
    const grouped: Record<string, IDepositItem> = {};

    allItems.forEach((item) => {
      if (!grouped[item.name]) {
        grouped[item.name] = { ...item };
      } else {
        grouped[item.name].qty += item.qty;
      }
    });

    const finalList = Object.values(grouped);

    const totalPrice = finalList.reduce(
      (sum, item) => (sum += item.price * item.qty),
      0
    );

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setList(finalList);
    setTotal(totalPrice);
  }, [data]);

  return (
    <div>
      <Card className="mb-2">
        <CardHeader>
          <CardTitle>Rekap Belanjaan</CardTitle>
        </CardHeader>

        <CardContent>
          <Card className="p-2">
            {list.length > 0 ? (
              <ul>
                {list.map((item, index) => {
                  const isLast = list.length - 1 === index;
                  return (
                    <li key={item.id}>
                      <div className="flex justify-between px-2 py-1">
                        <p>
                          {item.name} ({item.qty})
                        </p>
                        <p>Rp {item.price.toLocaleString()}</p>
                      </div>
                      {!isLast ? <hr className="my-1" /> : null}
                    </li>
                  );
                })}
              </ul>
            ) : (
              "belum ada pesanan..."
            )}
          </Card>

          <p className="text-right">
            <span className="text-xs">Total</span> : <br />
            <span className="font-bold">Rp {total.toLocaleString()}</span>
          </p>
        </CardContent>
      </Card>
      {!isOrderOpen ? (
        <div className="flex justify-end gap-2">
          {/*  */}
          <Button asChild>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${whatsappMessage}`}
              target="_blank"
            >
              Kirim WhatsApp
            </a>
          </Button>
          {/*  */}
          <Button variant="secondary" onClick={handleCopy}>
            {isCopied ? <CheckIcon className="text-green-500" /> : null}
            {isCopied ? "Disalin" : "Salin List Pesanan"}
          </Button>
        </div>
      ) : null}
    </div>
  );
};

export default CardTotal;
