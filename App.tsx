import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import AddItemForm from './components/AddItem'
import ShoppingList from './components/ShoppingList'
import { useShoppingItems } from './hooks/useShoppingItems'

export default function App() {
  const { items, addItem, deleteItem, togglePurchased } = useShoppingItems()

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping List</Text>
      <AddItemForm onSubmit={addItem} />
      <ShoppingList
        items={items}
        onToggle={togglePurchased}
        onDelete={deleteItem}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
})