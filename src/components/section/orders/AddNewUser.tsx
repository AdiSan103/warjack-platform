"use client";
import ordersType from "@/static/orders_type.json";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Form,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IAddNewUser } from "@/types/user-form";
import z from "zod";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { createDeposit } from "@/service/orders";
import { Spinner } from "@/components/ui/spinner";
import { IDepositWithItems } from "@/types/firebase";
import { Plus } from "lucide-react";
import { toast } from "sonner";
const formSchema = z.object({
  name: z.string().min(2).max(50),
  type_order: z.string().min(1).max(50),
});

const AddNewUser: React.FC<Omit<IAddNewUser, "is_open">> = ({ code }) => {
  const [Loading, setLoading] = useState<boolean>(false);
  const [Open, setOpen] = useState<boolean>(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      type_order: "1",
    },
  });

  const onSubmit = async (
    values: Pick<IDepositWithItems, "name" | "type_order">
  ) => {
    setLoading(true);
    try {
      await createDeposit(code, values.name, values.type_order);
      // close modal
      setOpen(false);
      // form rest
      form.reset();
      //
      toast("Titipan Baru Tersimpan!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Dialog open={Open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">
            <Plus /> Tambah Titipan
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Form Tambah Titipan</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tambah Titipan Orang</FormLabel>
                    <FormControl>
                      <Input placeholder="Nama Titipan..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="type_order"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pilih Tipe Titipan</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Tipe Titipan" />
                        </SelectTrigger>
                      </FormControl>

                      <SelectContent>
                        <SelectGroup>
                          {ordersType.map((item) => (
                            <SelectItem key={item.id} value={String(item.id)}>
                              {item.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={Loading}>
                Submit
                {Loading ? <Spinner /> : null}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddNewUser;
