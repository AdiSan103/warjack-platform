export type TTypeOrder = "1" | "2" | any;
export interface IOrder {
  id?: string;
  name: string;
  password?: string;
  is_open: boolean;
  created_at?: Date;
}

export interface IDeposit {
  id: string;
  name: string;
  order_id: string;
  type_order: TTypeOrder;
  total_users: number;
  note: string;
  created_at: Date;
}

export interface IDepositItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  // created_at: Date;
}

//
export interface IOrderResponse extends IOrder {
  id: string; // selalu ada saat fetch
}

// this single response items
// id?: string;
// name: string;
// order_id: string;
// is_open: boolean;
// type_order: string
// created_at: Date;
// items: {
//    id?: string;
//    name: string;
//    price: number;
//    qty: number;
//    created_at: Date;
// }[]
export interface IDepositWithItems extends IDeposit {
  items: IDepositItem[];
  is_open?: boolean;
}
