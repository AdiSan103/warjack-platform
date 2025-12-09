import { IDeposit, IOrder } from "./firebase";

export interface IProduct {
  id: string;
  name: string;
  price: number;
  category: string;
}
// export interface IUserForm extends IDeposit {
//   items?: IProduct[];
// }

export interface IAddNewUser extends IOrder {
  code: string;
}
