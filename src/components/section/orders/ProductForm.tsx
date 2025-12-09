"use client";

import { useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import productsData from "@/static/products.json";
import { replaceDepositItems } from "@/service/orders";
import { Spinner } from "@/components/ui/spinner";
import { IDepositItem, TTypeOrder } from "@/types/firebase";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  id: string;
  items: IDepositItem[];
  onSuccessSubmit: any;
  type_order: TTypeOrder;
  note: string;
  total_users: number;
};

const ProductForm: React.FC<Props> = ({
  id,
  items,
  onSuccessSubmit,
  type_order,
  note,
  total_users = 1,
}) => {
  const [isLoading, setLoading] = useState<boolean>(false);
  const [query, setQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedProducts, setSelectedProducts] =
    useState<IDepositItem[]>(items);
  // additional for deposit type 2 (groups)
  const [thisNote, setThisNote] = useState<string>("");
  const [totalUsers, setTotalUsers] = useState<number>(1);
  const [typeOrder, setTypeOrder] = useState<string>("1");

  // Filter products
  const filteredProducts = useMemo(() => {
    return productsData.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  // Select product
  const handleSelect = (product: (typeof productsData)[number]) => {
    const exists = selectedProducts.find((item) => item.id === product.id);

    if (!exists) {
      setSelectedProducts((prev) => [
        ...prev,
        { ...product, qty: 1 }, // qty default 1
      ]);
    }

    setQuery("");
    setDropdownOpen(false);
  };

  // Remove from list
  const removeProduct = (id: string) => {
    setSelectedProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // ADD Qty
  const increaseQty = (id: string) => {
    setSelectedProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, qty: Number(p.qty || 1) + 1 } : p))
    );
  };

  // MINUS Qty
  const decreaseQty = (id: string) => {
    setSelectedProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, qty: Math.max(1, Number(p.qty || 1) - 1) } : p
      )
    );
  };

  // ADD DEPOSIT to ORDER by ID
  const addItemsToOrder = async () => {
    setLoading(true);
    //
    onSuccessSubmit();

    try {
      await replaceDepositItems(id, selectedProducts, totalUsers, thisNote);
    } finally {
      setLoading(false);
    }
  };

  //
  useEffect(() => {
    setTotalUsers(total_users || 1);
    setThisNote(note ?? "-");
    setTypeOrder(type_order);
  }, [total_users, note, type_order]);

  return (
    <div className="space-y-4 w-full max-w-lg pt-3">
      {/* Search Input */}
      <div className="relative">
        <Input
          placeholder="Cari produk..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setDropdownOpen(true);
          }}
        />

        {/* DROPDOWN */}
        {dropdownOpen && query.length > 0 && (
          <div className="absolute w-full bg-white border rounded-md mt-1 shadow z-20">
            {filteredProducts.length === 0 ? (
              <div className="p-2 text-sm text-gray-500">
                Produk tidak ditemukan
              </div>
            ) : (
              filteredProducts.map((product) => (
                <button
                  key={product.id}
                  onClick={() => handleSelect(product)}
                  className="w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                >
                  {product.name} — Rp {product.price.toLocaleString()}
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* SELECTED LIST */}
      <div className="space-y-2">
        {selectedProducts.length ? (
          <>
            {selectedProducts.map((product) => (
              <div
                key={product.id}
                className="flex justify-between items-center border p-2 rounded-md bg-gray-50"
              >
                <div className="flex gap-2 items-center">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => removeProduct(product.id)}
                  >
                    <Trash size={16} />
                  </Button>

                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-gray-500">
                      Rp {product.price.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* QTY CONTROL */}
                <div className="flex items-center gap-2">
                  <Button size="sm" onClick={() => decreaseQty(product.id)}>
                    -
                  </Button>
                  <Button variant="outline" size="sm">
                    {product.qty}
                  </Button>
                  <Button size="sm" onClick={() => increaseQty(product.id)}>
                    +
                  </Button>
                </div>
              </div>
            ))}
          </>
        ) : (
          <Alert variant="info">
            <AlertDescription>Belum ada pesanan </AlertDescription>
          </Alert>
        )}
      </div>

      {/* 2️⃣ THIS FOR DEPOSIT TYPE GROUPS (2) */}
      {typeOrder === "2" ? (
        <>
          <section className="border-[1.5px] shadow p-3 rounded-md">
            {/* TOTAL USERS */}

            <div className="flex items-center justify-between gap-2 ">
              <p className="text-sm">Total Nitip : </p>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  onClick={() =>
                    setTotalUsers(totalUsers > 1 ? totalUsers - 1 : 1)
                  }
                >
                  -
                </Button>
                <Button variant="outline" size="sm" className="w-10">
                  {totalUsers}
                </Button>
                <Button size="sm" onClick={() => setTotalUsers(totalUsers + 1)}>
                  +
                </Button>
              </div>
            </div>

            <div className="w-full h-[0.5px] bg-gray-300 mt-4 mb-4"></div>

            {/* ADD NOTE */}
            <div className="flex flex-col justify-start items-start gap-2">
              <p className="text-sm">Tambahkan Catatan</p>
              <Textarea
                placeholder="Tambahkan Catatan "
                value={thisNote}
                onChange={(e) => {
                  setThisNote(e.target.value);
                }}
              />
            </div>
          </section>
        </>
      ) : (
        ""
      )}
      {/* BUTTON SUBMIT */}
      <div className="flex justify-end">
        <Button type="submit" onClick={addItemsToOrder} disabled={isLoading}>
          Simpan
          {isLoading ? <Spinner /> : null}
        </Button>
      </div>
    </div>
  );
};

export default ProductForm;
