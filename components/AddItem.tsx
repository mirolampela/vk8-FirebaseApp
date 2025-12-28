import React from 'react'
import { View, TextInput, Button, StyleSheet } from 'react-native'

interface AddItemFormProps {
  onSubmit: (name: string, quantity: string) => void
}

export default function AddItemForm({ onSubmit }: AddItemFormProps) {
  const [name, setName] = React.useState<string>('')
  const [quantity, setQuantity] = React.useState<string>('')

  const handleSubmit = () => {
    onSubmit(name, quantity)
    setName('')
    setQuantity('')
  }

  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="Name of the item"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Quantity"
        value={quantity}
        onChangeText={setQuantity}
      />
      <Button title="Add item" onPress={handleSubmit} />
    </View>
  )
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
})