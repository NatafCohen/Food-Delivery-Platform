import React from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';
import ImageUpload from '../components/imageUpload';
import { Picker } from '@react-native-picker/picker';

import {
  CATEGORY_OPTIONS,
  PRODUCT_CATEGORIES,
  getLocationError,
  toggleCategoryInList,
  DEFAULT_TEMP_PRODUCT
} from '../utils/ownerHomeHelpers';

export default function OwnerHomePageForm({
  formError,
  restaurant,
  setRestaurant,
  tempProduct,
  setTempProduct,
  locationErrors,
  setLocationErrors,
  onSubmit
}) {

  const handleInputChange = (name, value) => {
    setRestaurant(prev => ({ ...prev, [name]: value }));
  };

  const handleLocationChange = (name, value) => {
    setRestaurant(prev => ({ ...prev, [name]: value }));
    setLocationErrors(prev => ({
      ...prev,
      [name]: getLocationError(name, value)
    }));
  };

  const handleCategoryToggle = (catValue) => {
    setRestaurant(prev => ({
      ...prev,
      categories: toggleCategoryInList(prev.categories, catValue)
    }));
  };

  const handleAddProduct = () => {
    if (!tempProduct.name || !tempProduct.price) return;
    setRestaurant(prev => ({ ...prev, products: [...prev.products, tempProduct] }));
    setTempProduct(DEFAULT_TEMP_PRODUCT);
  };

  const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
  const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));

  return (
    <ScrollView style={styles.container}>
      {formError ? <Text style={styles.errorText}>{formError}</Text> : null}

      <Text style={styles.label}>Restaurant Name</Text>
      <TextInput value={restaurant.name} onChangeText={(t) => handleInputChange('name', t)} style={styles.input} />

      <Text style={styles.label}>Address</Text>
      <TextInput value={restaurant.address} onChangeText={(t) => handleInputChange('address', t)} style={styles.input} />

      <Text style={styles.label}>Latitude</Text>
      <TextInput value={restaurant.lat} keyboardType="numeric" onChangeText={(t) => handleLocationChange('lat', t)} style={styles.input} />
      {!!locationErrors.lat && <Text style={styles.errorText}>{locationErrors.lat}</Text>}

      <Text style={styles.label}>Longitude</Text>
      <TextInput value={restaurant.lng} keyboardType="numeric" onChangeText={(t) => handleLocationChange('lng', t)} style={styles.input} />
      {!!locationErrors.lng && <Text style={styles.errorText}>{locationErrors.lng}</Text>}

      <Text style={styles.label}>Opening Hour</Text>
      <View style={styles.timeRow}>
        <View style={styles.pickerBoxSmall}><Picker selectedValue={restaurant.openHour} onValueChange={(v) => setRestaurant(p => ({...p, openHour: v}))} style={styles.picker}>{hours.map(h => <Picker.Item key={h} label={h} value={h} color="black" />)}</Picker></View>
        <Text style={{fontSize: 20}}>:</Text>
        <View style={styles.pickerBoxSmall}><Picker selectedValue={restaurant.openMin} onValueChange={(v) => setRestaurant(p => ({...p, openMin: v}))} style={styles.picker}>{minutes.map(m => <Picker.Item key={m} label={m} value={m} color="black" />)}</Picker></View>
      </View>

      <Text style={styles.label}>Closing Hour</Text>
      <View style={styles.timeRow}>
        <View style={styles.pickerBoxSmall}><Picker selectedValue={restaurant.closeHour} onValueChange={(v) => setRestaurant(p => ({...p, closeHour: v}))} style={styles.picker}>{hours.map(h => <Picker.Item key={h} label={h} value={h} color="black" />)}</Picker></View>
        <Text style={{fontSize: 20}}>:</Text>
        <View style={styles.pickerBoxSmall}><Picker selectedValue={restaurant.closeMin} onValueChange={(v) => setRestaurant(p => ({...p, closeMin: v}))} style={styles.picker}>{minutes.map(m => <Picker.Item key={m} label={m} value={m} color="black" />)}</Picker></View>
      </View>

      <Text style={styles.sectionTitle}>Categories</Text>
      <View style={styles.categoriesWrap}>
        {CATEGORY_OPTIONS.map(cat => (
          <Pressable key={cat} onPress={() => handleCategoryToggle(cat)} style={[styles.catBtn, restaurant.categories?.includes(cat) && styles.catSelected]}>
            <Text style={{ color: restaurant.categories?.includes(cat) ? 'white' : 'black' }}>{cat}</Text>
          </Pressable>
        ))}
      </View>

        <Text style={styles.imageTitle}>Restaurant Image</Text>
        <ImageUpload 
            image={restaurant.image} 
            onImageChange={(img) => setRestaurant(p => ({...p, image: img}))} 
            onImageRemove={() => setRestaurant(p => ({...p, image: ''}))} 
        />
      <Text style={styles.sectionTitle}>Add Menu Items</Text>
      <TextInput placeholder="Product Name" placeholderTextColor="black" value={tempProduct.name} onChangeText={(t) => setTempProduct(p => ({...p, name: t}))} style={styles.input} />
      <TextInput placeholder="Price"  placeholderTextColor="black" keyboardType="numeric" value={tempProduct.price} onChangeText={(t) => setTempProduct(p => ({...p, price: t}))} style={styles.input} />
      
      <View style={styles.pickerBox}>
        <Picker selectedValue={tempProduct.category} style={{ color: 'black' }} onValueChange={(v) => setTempProduct(p => ({...p, category: v}))}>
          <Picker.Item label="Select category..." value="" color="black" />
          {PRODUCT_CATEGORIES.map(c => <Picker.Item key={c} label={c} value={c} color="black" />)}
        </Picker>
      </View>

      <Pressable onPress={handleAddProduct} style={styles.addBtn}><Text style={{ color: 'white' }}>Add Item</Text></Pressable>

      {restaurant.products?.map((p, i) => <Text key={i} style={styles.productItem}>• {p.name} ({p.category}) - {p.price}₪</Text>)}

      <Pressable onPress={onSubmit} style={styles.saveBtn}><Text style={{ color: 'white' }}>Save Restaurant</Text></Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  label: { fontWeight: 'bold', marginTop: 10, padding:5 },
  imageTitle: { fontWeight: 'bold', paddingVertical: 15,  fontSize: 16 },
  sectionTitle: { fontWeight: 'bold', marginTop: 10, padding:5 , fontSize: 16},
  input: { borderWidth: 1, borderColor: '#ccc', padding: 15, borderRadius: 30, marginTop: 5 },
  errorText: { color: 'red', marginTop: 5 },
  timeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 20, gap: 10 },
  pickerBoxSmall: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 30, height: 70, overflow: 'hidden' },
  picker: { height: 50, color: 'black',marginTop: -50, transform: [{ scaleX: 0.7 }, { scaleY: 0.7 }] },
  pickerBox: { borderWidth: 1, borderColor: '#ccc', borderRadius: 20, marginTop: 10 },
  categoriesWrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 },
  catBtn: { padding: 8, margin: 4, borderWidth: 1, borderRadius: 20, borderColor: '#00C2E8' },
  catSelected: { backgroundColor: '#00C2E8', borderColor: '#00C2E8' },
  addBtn: { backgroundColor: '#a5a3a3', padding: 12, marginTop: 10, borderRadius: 20, alignItems: 'center' },
  saveBtn: { backgroundColor: '#00C2E8', padding: 14, marginTop: 20, borderRadius: 20, alignItems: 'center' },
  productItem: { marginTop: 4 }
});