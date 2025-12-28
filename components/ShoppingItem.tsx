import React from 'react'
import { View, Text, Button, StyleSheet } from 'react-native'
import { ShoppingItem as ShoppingItemType } from '../types/ShoppingItem'

interface ShoppingItemProps {
  item: ShoppingItemType
  onToggle: (id: string, currentStatus: boolean) => void
  onDelete: (id: string) => void
}

export default function ShoppingItem({ item, onToggle, onDelete }: ShoppingItemProps) {
  return (
    <View style={styles.item}>
      <Text style={[styles.itemText, item.purchased ? styles.purchased : null]}>
        {item.name} - {item.quantity}
      </Text>
      <View style={styles.buttons}>
        <Button
          title={item.purchased ? "✓" : "○"}
          onPress={() => onToggle(item.id, item.purchased)}
        />
        <Button title="Delete" onPress={() => onDelete(item.id)} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#fff',
    marginBottom: 5,
    borderRadius: 5,
  },
  itemText: {
    color: '#333',
    fontSize: 16,
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
  },
  purchased: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
})