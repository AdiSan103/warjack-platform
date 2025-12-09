"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  Form,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IAddNewUser } from "@/types/user-form";
import z from "zod";

import { updateOrder } from "@/service/orders";
import { Spinner } from "@/components/ui/spinner";
import { IOrder } from "@/types/firebase";
import { Info } from "lucide-react";
const formSchema = z.object({
  password: z.string().min(2).max(50),
});

const ActionOrder: React.FC<IAddNewUser> = ({
  code,
  name,
  is_open,
  password,
}) => {
  const [isLoading, setLoading] = useState<boolean>(false);
  const [isOpen, setOpen] = useState<boolean>(false);
  const [customError, setCustomError] = useState<string>();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
    },
  });

  const onSubmit = async (values: Pick<IOrder, "password">) => {
    setLoading(true);
    try {
      // check password
      if (password === values.password) {
        await updateOrder(code, !is_open); // changes is_open value
        // close modal
        setOpen(false);
        // form rest
        form.reset();
        // reset if there is error
        setCustomError("");
      } else {
        setCustomError("Password Key Salah!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Dialog open={isOpen} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">
            <Info />
            {is_open ? "Tutup Orderan" : "Buka Orderan"}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>
            {is_open ? "Tutup" : "Buka"} Orderan {name}?
          </DialogTitle>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Masukkan Key Password</FormLabel>
                    <FormControl>
                      <Input placeholder="Password" {...field} />
                    </FormControl>
                    <FormMessage />
                    <FormDescription className="text-red-600">
                      {customError}
                    </FormDescription>
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                Submit
                {isLoading ? <Spinner /> : null}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ActionOrder;
