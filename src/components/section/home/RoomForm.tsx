"use client";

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
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { createOrder } from "@/service/orders";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { db } from "@/lib/firebase";

const formSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter").max(50),
  password: z.string().min(2, "Password minimal 2 karakter").max(50),
});

type RoomFormType = z.infer<typeof formSchema>;

const RoomForm = () => {
  const router = useRouter();
  const [Loading, setLoading] = useState<boolean>(false);

  const form = useForm<RoomFormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      password: "",
    },
  });

  const onSubmit = async (values: RoomFormType) => {
    setLoading(true);
    try {
      const orderId = await createOrder(values);
      // redirect client-side
      router.push("/orders/" + orderId);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
        {/* FIELD NAME */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama Kang Pesan</FormLabel>
              <FormControl>
                <Input placeholder="Masukkan nama" {...field} />
              </FormControl>
              <FormDescription>Pesanan atas nama siapa?</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* FIELD PASSWORD */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="text" placeholder="Masukkan password" {...field} />
              </FormControl>
              <FormDescription>
                Buat kode keamanan untuk akses fitur "ADMIN" nanti
              </FormDescription>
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
  );
};

export default RoomForm;
