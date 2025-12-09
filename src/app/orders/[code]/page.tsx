"use client";
import ActionOrder from "@/components/section/orders/ActionOrder";
import AddNewUser from "@/components/section/orders/AddNewUser";
import CardTotal from "@/components/section/orders/CardTotal";
import UserForm from "@/components/section/orders/UserForm";
import {
  Accordion,
  AccordionContent,
  AccordionTrigger,
  AccordionItem,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getDepositsByOrderId, getOrder } from "@/service/orders";
import { IDepositWithItems, IOrder } from "@/types/firebase";
import { CheckIcon, CopyIcon, InfoIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const Orders = () => {
  const [infoOrder, setInfoOrder] = useState<IOrder>();
  const [depositOrders, setDepositOrders] = useState<IDepositWithItems[]>([]);
  const [isLoading, setLoading] = useState<boolean>(false);
  const { push } = useRouter();
  const params = useParams();
  const paramsCode = Array.isArray(params.code) ? params.code[0] : params.code;

  const [isCopied, setIsCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(
      `${window.location.origin}/orders/${paramsCode}`
    );
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 5000);
  };

  useEffect(() => {
    try {
      setLoading(true);
      if (!paramsCode) return;

      // Realtime Order
      const unsubOrder = getDepositsByOrderId(paramsCode, (data) => {
        if (Array.isArray(data) && data.length > 0) {
          setDepositOrders(data);
        } else {
          // data not found
          // redirect client-side
          push("/not-found");
        }
      });

      // Realtime Deposits
      const unsubDeposit = getOrder(paramsCode, (data) => {
        if (data) {
          setInfoOrder(data);
        }
      });

      return () => {
        unsubOrder();
        unsubDeposit();
      };
    } finally {
      //
      setLoading(false);
    }
  }, [paramsCode, push]);

  return (
    <div>
      <Alert className="mb-4" variant="info">
        <InfoIcon />
        <AlertTitle className="font-bold">Order ID</AlertTitle>
        <AlertDescription>{paramsCode}</AlertDescription>
      </Alert>
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <div className="flex justify-between items-center mb-5 gap-3">
            <h1 className="text-xl font-bold">Titipan {infoOrder?.name}</h1>
            <Button variant="secondary" onClick={handleCopy}>
              {isCopied ? (
                <CheckIcon className="text-green-500" />
              ) : (
                <CopyIcon />
              )}
              {isCopied ? "Disalin" : "Salin Link"}
            </Button>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="item-1"
            className="w-full flex flex-col gap-3 mb-6"
          >
            {depositOrders?.map((item, index) => {
              return (
                <AccordionItem
                  key={item.id}
                  value={"item-" + item.id}
                  className="border-2 px-5 rounded-xl"
                >
                  <AccordionTrigger className="font-semibold">
                    <div className="flex items-center gap-3">
                      <div className="rounded-full flex items-center justify-center text-white bg-gray-700 w-6 h-6 text-xs">
                        {index + 1}
                      </div>
                      <span className="text-lg ">{item.name}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance">
                    <UserForm
                      key={item.id}
                      id={item.id}
                      name={item.name}
                      items={item.items}
                      is_open={infoOrder?.is_open}
                      total_users={item.total_users}
                      type_order={item.type_order}
                      note={item.note}
                    />
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>

          <CardTotal
            data={depositOrders}
            isOrderOpen={infoOrder?.is_open ?? false}
            orderName={infoOrder?.name ?? ""}
          />
          <div className=" mb-10"></div>

          <div className="fixed left-0 bottom-0 z-50 w-full flex p-2 gap-2 items-center justify-center bg-black rounded-t-3xl">
            <ActionOrder
              name={infoOrder?.name ? infoOrder?.name : ""}
              code={paramsCode ? paramsCode : ""}
              is_open={infoOrder?.is_open ?? false}
              password={infoOrder?.password ?? ""}
            />
            {infoOrder?.is_open ? (
              <AddNewUser
                name={infoOrder?.name ? infoOrder?.name : ""}
                code={paramsCode ? paramsCode : ""}
              />
            ) : null}
          </div>
        </>
      )}
    </div>
  );
};

export default Orders;
