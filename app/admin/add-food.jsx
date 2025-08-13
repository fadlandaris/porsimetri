import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, Alert, TextInput,
  Image, ActivityIndicator, StyleSheet, ScrollView
} from 'react-native';
import { useAuth } from '@clerk/clerk-expo';
import * as ImagePicker from 'expo-image-picker';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '@/lib/firebaseConfig';
import { COLORS } from '@/constants/colors';
import { foodCategory } from '@/data';
import { Dropdown } from 'react-native-element-dropdown';
// import DataPushDelete from '@/components/data-push';

const CLOUD_NAME = 'drzisq9q3';
const UPLOAD_PRESET = 'porsimetri_preset';

const AddFoodAdminScreen = () => {
  const { signOut } = useAuth();

  const [title, setTitle] = useState('');
  const [foodCategoryValue, setFoodCategoryValue] = useState('');
  const [descriptions, setDescriptions] = useState([{ desc: '', value: '' }]);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: async () => await signOut() },
    ]);
  };

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Izin Ditolak', 'Aplikasi memerlukan akses galeri.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const uri = result.assets[0].uri;
      setImage(uri);
    }
  };

  const uploadToCloudinary = async () => {
    if (!image) {
      Alert.alert('Error', 'Pilih gambar terlebih dahulu');
      return;
    }
    if (!foodCategoryValue) {
      Alert.alert('Error', 'Pilih kategori terlebih dahulu');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('file', {
        uri: image,
        type: 'image/jpeg',
        name: 'upload.jpg',
      });
      formData.append('upload_preset', UPLOAD_PRESET);
      formData.append('folder', 'porsimetri');

      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (data.secure_url) {
        await saveToFirestore(data.secure_url);
        Alert.alert('Sukses', 'Data makanan berhasil disimpan!');
        resetForm();
      } else {
        throw new Error('Upload gagal');
      }
    } catch (error) {
      console.error('Upload gagal:', error);
      Alert.alert('Error', 'Gagal upload gambar');
    } finally {
      setLoading(false);
    }
  };

  const saveToFirestore = async (imageUrl) => {
    const currentDate = new Date().toISOString().split('T')[0];
    await addDoc(collection(db, 'foods'), {
      title,
      descriptions,
      foodCategory: foodCategoryValue,
      date: currentDate,
      imageUrl,
    });
  };

  const resetForm = () => {
    setTitle('');
    setFoodCategoryValue('');
    setDescriptions([{ desc: '', value: '' }]);
    setImage(null);
  };

  const handleAddDescription = () => {
    setDescriptions([...descriptions, { desc: '', value: '' }]);
  };

  const handleDescriptionChange = (index, field, value) => {
    const updated = [...descriptions];
    updated[index][field] = value;
    setDescriptions(updated);
  };

  const filteredCategories = foodCategory.filter(cat => cat.id >= 1 && cat.id <= 8)
    .map(cat => ({
      label: cat.category,
      value: cat.category,
      icon: cat.img
    }));

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: 'white' }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 20 }}>Tambah Makanan Baru</Text>

      <TextInput
        placeholder="Nama Makanan"
        value={title}
        onChangeText={setTitle}
        placeholderTextColor={COLORS.text}
        style={styles.input}
      />

      <Dropdown
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        data={filteredCategories}
        labelField="label"
        valueField="value"
        placeholder="Pilih Kategori"
        value={foodCategoryValue}
        onChange={item => setFoodCategoryValue(item.value)}
        renderLeftIcon={item => (
          <Image source={item?.icon} style={{ width: 20, height: 20, marginRight: 8 }} />
        )}
      />

      {descriptions.map((item, index) => (
        <View key={index} style={{ marginBottom: 10 }}>
          <TextInput
            placeholder={`Deskripsi ${index + 1}`}
            value={item.desc}
            onChangeText={(text) => handleDescriptionChange(index, 'desc', text)}
            placeholderTextColor={COLORS.text}
            style={styles.input}
          />
          <TextInput
            placeholder={`Nilai ${index + 1}`}
            value={item.value}
            onChangeText={(text) => handleDescriptionChange(index, 'value', text)}
            placeholderTextColor={COLORS.text}
            style={styles.input}
          />
        </View>
      ))}

      <TouchableOpacity onPress={handleAddDescription} style={styles.addFieldButton}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>+ Tambah Deskripsi</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={pickImage} style={styles.imageButton}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Pilih Gambar</Text>
      </TouchableOpacity>

      {image && <Image source={{ uri: image }} style={styles.previewImage} />}

      {loading ? (
        <ActivityIndicator size="large" color={COLORS.primary} />
      ) : (
        <TouchableOpacity onPress={uploadToCloudinary} style={styles.saveButton}>
          <Text style={{ color: 'white', fontWeight: 'bold' }}>Simpan</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity onPress={handleSignOut} style={styles.logoutButton}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
      </TouchableOpacity>

      {/* <DataPushDelete /> */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  input: {
    color: COLORS.text,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 5,
  },
  dropdown: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    marginBottom: 10,
  },
  placeholderStyle: {
    fontSize: 16,
    color: COLORS.text,
  },
  selectedTextStyle: {
    fontSize: 16,
    color: COLORS.text,
  },
  addFieldButton: {
    backgroundColor: '#555',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  imageButton: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
  },
  saveButton: {
    backgroundColor: 'green',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutButton: {
    backgroundColor: 'red',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
});

export default AddFoodAdminScreen;
