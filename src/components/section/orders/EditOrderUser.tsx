"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import ProductForm from "./ProductForm";
import { IDepositItem, IDepositWithItems, TTypeOrder } from "@/types/firebase";
import { toast } from "sonner";

type Props = Pick<
  IDepositWithItems,
  "id" | "name" | "items" | "is_open" | "note" | "total_users" | "type_order"
>;

const EditOrderUser: React.FC<Props> = ({
  name,
  id,
  items,
  type_order,
  note,
  total_users,
}) => {
  const [isOpen, setOpen] = useState<boolean>(false);
  const changeDialogStatus = () => {
    setOpen(!isOpen);

    toast("Daftar Pesanan Tersimpan!");
  };

  return (
    <div className="w-full">
      <Dialog open={isOpen} onOpenChange={setOpen}>
        <DialogTrigger className="w-full" asChild>
          <Button className="w-full border-2 mt-2" variant="outline">
            Edit Pesanan
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Titipan : {name}</DialogTitle>
            <DialogDescription asChild>
              <ProductForm
                items={items}
                id={id}
                onSuccessSubmit={changeDialogStatus}
                type_order={type_order}
                total_users={total_users}
                note={note}
              />
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EditOrderUser;
