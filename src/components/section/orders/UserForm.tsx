import React, { useMemo } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import DeleteUser from "./DeleteUser";
import EditOrderUser from "./EditOrderUser";
import { IDepositWithItems } from "@/types/firebase";
import { Alert, AlertDescription } from "@/components/ui/alert";

type Props = Pick<
  IDepositWithItems,
  "id" | "name" | "items" | "is_open" | "note" | "total_users" | "type_order"
>;

const UserForm: React.FC<Props> = ({
  id,
  name,
  items,
  is_open,
  note,
  total_users = 0,
  type_order,
}) => {
  const total = useMemo(() => {
    return items?.reduce((prev, current) => {
      return (prev += current.price * current.qty);
    }, 0);
  }, [items]);

  const forDebt = (totalUsers: number, totalCost: number) => {
    return totalCost / (totalUsers || 1);
  };

  return (
    <Card>
      <CardContent className="pt-4">
        <Card className="p-2">
          {Array.isArray(items) && items.length > 0 ? (
            <ul>
              {items?.map((item, index) => {
                const isLast = items.length - 1 === index;
                return (
                  <li key={item.id}>
                    <div className="flex justify-between px-2 py-1">
                      <p>
                        {item.name} ({item.qty})
                      </p>
                      <p> Rp {item.price.toLocaleString()}</p>
                    </div>
                    {!isLast ? <hr className="my-1" /> : null}
                  </li>
                );
              })}
            </ul>
          ) : (
            <Alert variant="info">
              <AlertDescription>Belum ada pesanan dari {name}</AlertDescription>
            </Alert>
          )}
        </Card>
        <div className="flex justify-between">
          <p className="text-left mt-2">
            <span className="text-xs">Total</span> : <br />
            <span className="font-bold">Rp {total.toLocaleString()}</span>
          </p>
          {/*  */}
          {type_order === "2" ? (
            <p className="text-right mt-2">
              <span className="text-xs">Total Titipan</span> ( {total_users}{" "}
              orang )
              <br />
              <span className="font-bold">
                Rp {forDebt(total_users, total).toLocaleString()}
              </span>
            </p>
          ) : (
            ""
          )}
        </div>
      </CardContent>
      <CardFooter>
        {is_open ? (
          <div className="flex gap-2 items-center justify-end w-full">
            <EditOrderUser
              items={items}
              name={name}
              id={id}
              note={note}
              type_order={type_order}
              total_users={total_users}
            />
            <DeleteUser name={name} code={id} />
          </div>
        ) : (
          <span className="flex mx-auto italic text-xs">
            *orderan telah di tutup oleh admin
          </span>
        )}
      </CardFooter>
    </Card>
  );
};

export default UserForm;
