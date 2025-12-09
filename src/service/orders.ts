"use client";

import {
  doc,
  setDoc,
  getDoc,
  getDocs,
  collection,
  query,
  where,
  deleteDoc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  IDeposit,
  IDepositItem,
  IDepositWithItems,
  IOrder,
} from "@/types/firebase";

// Function: Create Order (POST)
export async function createOrder(
  data: Omit<IOrder, "id" | "created_at" | "password" | "is_open">
) {
  const id = crypto.randomUUID();

  const payload: IOrder = {
    ...data,
    is_open: true,
    created_at: new Date(),
  };

  await setDoc(doc(db, "orders", id), payload);

  return id;
}

// Function: Create Deposit (POST)
export async function createDeposit(
  orderId: string,
  name: string,
  type_order: "1" | "2"
) {
  const depositId = crypto.randomUUID();

  const payload: Omit<IDeposit, "id" | "total_users" | "note"> = {
    name,
    type_order: type_order,
    order_id: orderId,
    created_at: new Date(),
  };
  await setDoc(doc(db, "order_deposit", depositId), payload);

  return depositId;
}

// Function: Add Item to Deposit (POST)
export async function addDepositItem(
  depositId: string,
  item: IDepositItem
  // item: { name: string; price: number; qty: number }
) {
  const itemId = crypto.randomUUID();

  await setDoc(doc(db, "order_deposit", depositId, "items", itemId), {
    ...item,
    created_at: new Date(),
  });

  return itemId;
}

// GET: Fetch Order
export function getOrder(
  orderId: string,
  callback: (data: IOrder | null) => void
) {
  const ref = doc(db, "orders", orderId);

  const unsub = onSnapshot(ref, (snap) => {
    if (!snap.exists()) return callback(null);

    callback({
      id: snap.id,
      ...(snap.data() as IOrder),
    });
  });

  return unsub;
}

// UPDATE :  Update Data Order
export async function updateOrder(orderId: string, isOpen: boolean) {
  if (!orderId) return false;

  const ref = doc(db, "orders", orderId);

  try {
    await updateDoc(ref, {
      is_open: isOpen,
      updated_at: new Date(),
    });

    return true;
  } catch (error) {
    console.error("Error updating order status:", error);
    return false;
  }
}

// Realtime: Fetch Deposit + Items by OrderId
export function getDepositsByOrderId(
  orderId: string,
  callback: (data: IDepositWithItems[]) => void
) {
  const q = query(
    collection(db, "order_deposit"),
    where("order_id", "==", orderId)
  );

  // LISTEN parent collection
  const unsubParent = onSnapshot(q, (snap) => {
    const deposits: IDepositWithItems[] = [];
    const unsubItems: (() => void)[] = []; // store unsub for each items listener

    snap.forEach((depositDoc) => {
      const depositId = depositDoc.id;
      const depositData = depositDoc.data();

      // LISTEN subcollection "items"
      const itemsRef = collection(db, "order_deposit", depositId, "items");

      const unsub = onSnapshot(itemsRef, (itemsSnap) => {
        const items = itemsSnap.docs.map((d) => ({
          ...(d.data() as IDepositItem),
          id: d.id,
        }));

        const fullData: IDepositWithItems = {
          id: depositId,
          ...(depositData as Omit<IDepositWithItems, "id" | "items">),
          items,
        };

        // Update array deposit
        const index = deposits.findIndex((x) => x.id === depositId);

        if (index >= 0) deposits[index] = fullData;
        else deposits.push(fullData);

        callback([...deposits]);
      });

      unsubItems.push(unsub);
    });
  });

  return () => {
    unsubParent();
  };
}

// GET : Fetch Depost bt Id
export async function getDepositById(
  depositId: string
): Promise<IDepositWithItems | null> {
  // Get deposit detail
  const depositRef = doc(db, "order_deposit", depositId);
  const depositSnap = await getDoc(depositRef);

  if (!depositSnap.exists()) return null;

  // Get items inside deposit
  const itemsRef = collection(db, "order_deposit", depositId, "items");
  const itemsSnap = await getDocs(itemsRef);

  const items: IDepositItem[] = itemsSnap.docs.map((d) => ({
    ...(d.data() as IDepositItem),
    id: d.id,
  }));

  return {
    id: depositId,
    ...(depositSnap.data() as Omit<IDepositWithItems, "id" | "items">),
    items,
  };
}

// Delete Deposit By Id
export async function deleteDepositById(depositId: string) {
  // 1. Hapus semua items dalam subcollection
  const itemsRef = collection(db, "order_deposit", depositId, "items");
  const itemsSnap = await getDocs(itemsRef);

  const deletePromises = itemsSnap.docs.map((itemDoc) =>
    deleteDoc(doc(db, "order_deposit", depositId, "items", itemDoc.id))
  );

  await Promise.all(deletePromises);

  // 2. Hapus deposit utama
  await deleteDoc(doc(db, "order_deposit", depositId));

  return true;
}

// Replace all items inside a deposit
export async function replaceDepositItems(
  depositId: string,
  items: IDepositItem[],
  total_users: number,
  note: string
) {
  const itemsRef = collection(db, "order_deposit", depositId, "items");

  // 1. Hapus semua items lama
  const oldItemsSnap = await getDocs(itemsRef);
  const deletePromises = oldItemsSnap.docs.map((docSnap) =>
    deleteDoc(doc(db, "order_deposit", depositId, "items", docSnap.id))
  );
  await Promise.all(deletePromises);

  // 2. Tambahkan items baru
  const addPromises = items.map((item) => {
    const newId = crypto.randomUUID();
    return setDoc(doc(db, "order_deposit", depositId, "items", newId), {
      ...item,
      created_at: new Date(),
    });
  });

  await Promise.all(addPromises);

  // 3. Update informasi single (di parent doc)
  await updateDoc(doc(db, "order_deposit", depositId), {
    total_users,
    note,
    updated_at: new Date(),
  });

  return true;
}
