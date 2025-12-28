import React from 'react'
import { FlatList } from 'react-native'
import { ShoppingItem as ShoppingItemType } from '../types/ShoppingItem'
import ShoppingItem from './ShoppingItem'

interface ShoppingListProps {
  items: ShoppingItemType[]
  onToggle: (id: string, currentStatus: boolean) => void
  onDelete: (id: string) => void
}

export default function ShoppingList({ items, onToggle, onDelete }: ShoppingListProps) {
  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ShoppingItem 
          item={item} 
          onToggle={onToggle} 
          onDelete={onDelete} 
        />
      )}
    />
  )
}