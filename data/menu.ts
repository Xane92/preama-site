export interface MenuItem {
  name: string;
  price: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

import menuData from "./menu.json";

const menu: MenuCategory[] = menuData;

export default menu;
