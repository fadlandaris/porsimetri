import React from 'react'
import { View, Button, Alert, Text } from 'react-native'
import { deleteAllFoodsData } from '@/utils/delete-real-data'
import { uploadRealFoodData } from '@/utils/upload-read-data'

const DataPushDelete = () => {

  const handleDeleteDummy = async () => {
    await deleteAllFoodsData()
    Alert.alert('Selesai', 'Dummy data berhasil dihapus!')
  }

  const handleUploadRealData = async () => {
    await uploadRealFoodData()
    Alert.alert('Selesai', 'Data asli berhasil diupload!')
  }

  return (
    <View style={{ padding: 20 }}>
      <View style={{ marginVertical: 10 }} />
      <Button title="Delete real Data" color="red" onPress={handleDeleteDummy} />
      <View style={{ marginVertical: 10 }} />
      <Button title="Upload Real Data" color="green" onPress={handleUploadRealData} />
    </View>
  )
}

export default DataPushDelete