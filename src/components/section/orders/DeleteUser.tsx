import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { deleteDepositById } from "@/service/orders";

const DeleteUser: React.FC<{ name: string; code: string }> = ({
  name,
  code,
}) => {
  const [Loading, setLoading] = useState<boolean>(false);
  const [Open, setOpen] = useState<boolean>(false);

  const deleteItem = async () => {
    try {
      setLoading(true);
      await deleteDepositById(code);
      // close modal
      setOpen(false);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="w-full">
      <Dialog open={Open} onOpenChange={setOpen}>
        <DialogTrigger className="w-full">
          {" "}
          <Button
            className="w-full border-2 mt-2 bg-red-100"
            variant="secondary"
          >
            Hapus Pesanan
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Bener Mau Hapus si {name}?</DialogTitle>
            <DialogDescription>
              <span>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Cupiditate aliquam non hic obcaecati nobis officia suscipit
                maxime nesciunt sunt molestias!
              </span>

              <Button
                className="w-full border-2 mt-2 bg-red-100"
                variant="secondary"
                disabled={Loading}
                onClick={deleteItem}
              >
                Ya Hapus!
                {Loading ? <Spinner /> : null}
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DeleteUser;
