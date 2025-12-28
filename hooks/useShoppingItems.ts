import { useState, useEffect } from 'react'
import { ref, push, onValue, remove, update } from 'firebase/database'
import { database } from '../firebase/Config'
import { ShoppingItem } from '../types/ShoppingItem'

export function useShoppingItems() {
  const [items, setItems] = useState<ShoppingItem[]>([]);

  useEffect(() => {
    const itemsRef = ref(database, 'shoppingItems/');
    onValue(itemsRef, (snapshot) => {
      const data = snapshot.val()
      if (data) {
        const itemsArray: ShoppingItem[] = Object.keys(data).map((key) => ({
          id: key,
          name: data[key].name,
          quantity: data[key].quantity,
          purchased: data[key].purchased,
        }));
        setItems(itemsArray);
      } else {
        setItems([]);
      }
    })
  }, [])

  const addItem = (name: string, quantity: string) => {
    if (name.trim() !== '') {
      push(ref(database, 'shoppingItems/'), {
        name: name,
        quantity: quantity,
        purchased: false,
      })
    }
  }

  const deleteItem = (id: string) => {
    remove(ref(database, `shoppingItems/${id}`));
  }

  const togglePurchased = (id: string, currentStatus: boolean) => {
    update(ref(database, `shoppingItems/${id}`), {
      purchased: !currentStatus,
    })
  }

  return { items, addItem, deleteItem, togglePurchased };
}