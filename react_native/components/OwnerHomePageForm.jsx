import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import ImageUpload from '../components/imageUpload';
import {
  CATEGORY_OPTIONS,
  PRODUCT_CATEGORIES,
  getLocationError,
  toggleCategoryInList,
  DEFAULT_TEMP_PRODUCT
} from '../utils/ownerHomeHelpers';
import { OwnerHomePageFormStyles } from '../styles/OwnerHomePageFormStyles';
import { validateLongitude, validateLatitude } from '../utils/validators';
import { useTheme } from '../context/ThemeContext';

// A reusable dropdown component using a Modal to select values from a provided list
const CustomDropdown = ({ selectedValue, onValueChange, options, placeholder }) => {
    const { colors } = useTheme();
    const styles = OwnerHomePageFormStyles(colors);
    const [modalVisible, setModalVisible] = useState(false);
    
    const safeOptions = Array.isArray(options) ? options : [];
    
    const selectedOption = safeOptions.find(opt => String(opt.value) === String(selectedValue));
    const selectedLabel = selectedOption ? selectedOption.label : null;

    return (
        <View style={{ flex: 1, justifyContent: 'center' }}>
            <TouchableOpacity 
                style={styles.dropdownButton} 
                onPress={() => setModalVisible(true)}
            >
                <Text style={{ color: selectedLabel ? colors.text : colors.textMuted, textAlign: 'center' }}>
                    {selectedLabel || placeholder}
                </Text>
            </TouchableOpacity>

            <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
                <TouchableOpacity style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
                    <View style={styles.modalContent}>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            {safeOptions.map(opt => (
                                <TouchableOpacity 
                                    key={String(opt.value)} 
                                    style={styles.modalOption}
                                    onPress={() => {
                                        onValueChange(opt.value);
                                        setModalVisible(false);
                                    }}
                                >
                                    <Text style={[styles.modalOptionText, String(selectedValue) === String(opt.value) && { color: '#00C2E8', fontWeight: 'bold' }]}>
                                        {opt.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
};

// Main form component for restaurant owners to create new restaurants and add initial menu items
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
  const { colors } = useTheme();
  const styles = OwnerHomePageFormStyles(colors);
  const [productError, setProductError] = useState('');
// Handles changes to text inputs, updating the restaurant state and validating required fields
  const handleInputChange = (name, value) => {
    setRestaurant(prev => ({ ...prev, [name]: value }));
    let errorMsg = '';
    if (!value?.toString().trim()) {
      errorMsg = 'This field is required.';
    }
    setLocationErrors(prev => ({ ...prev, [name]: errorMsg }));
  };

  // Handles changes to latitude and longitude inputs, ensuring only numeric values are accepted and validated
  const handleLocationChange = (name, value) => {
    const numericValue = value.replace(/[^0-9.-]/g, '');
    setRestaurant(prev => ({ ...prev, [name]: value }));
    let errorMsg = '';
    if (name === 'lat') errorMsg = validateLatitude(numericValue);
    if (name === 'lng') errorMsg = validateLongitude(numericValue);
    setLocationErrors(prev => ({
      ...prev,
      [name]: errorMsg
    }));
  };

  // Toggles the presence of a category in the restaurant's category list
  const handleCategoryToggle = (catValue) => {
    setRestaurant(prev => ({
      ...prev,
      categories: toggleCategoryInList(prev.categories, catValue)
    }));
  };

  // Validates menu item fields and appends the product to the restaurant's product list
  const handleAddProduct = () => {
    if (!tempProduct.name?.trim()) {
      setProductError("Product name is required");
      return;
    }
    if (!tempProduct.price) {
      setProductError("Product price is required");
      return;
    }
    if (!tempProduct.description) {
      setProductError("Product description is required");
      return;
    }
    setProductError('');
    setRestaurant(prev => ({ ...prev, products: [...prev.products, tempProduct] }));
    setTempProduct(DEFAULT_TEMP_PRODUCT);
  };

  const hourOptions = Array.from({ length: 24 }, (_, i) => ({ label: i.toString().padStart(2, '0'), value: i }));
  const minuteOptions = Array.from({ length: 60 }, (_, i) => ({ label: i.toString().padStart(2, '0'), value: i }));
  const productCategoryOptions = PRODUCT_CATEGORIES.map(c => ({ label: c, value: c }));

  return (
    <ScrollView style={styles.container}>
      {/* Display form-level error message if validation fails */}
      {formError ? <Text style={styles.errorText}>{formError}</Text> : null}

      <Text style={styles.label}>Restaurant Name</Text>
      <TextInput 
        placeholder=""
        value={restaurant.name} 
        onChangeText={(t) => handleInputChange('name', t)} 
        style={[styles.input, locationErrors.name && { borderColor: 'red' }]} 
      />
      {locationErrors.name ? <Text style={styles.validationError}>{locationErrors.name}</Text> : null}

      <Text style={styles.label}>Address</Text>
      <TextInput 
        placeholder=""
        value={restaurant.address} 
        onChangeText={(t) => handleInputChange('address', t)} 
        style={[styles.input, locationErrors.address && { borderColor: 'red' }]} 
      />
      {locationErrors.address ? <Text style={styles.validationError}>{locationErrors.address}</Text> : null}
    {/* Location coordinates inputs with numeric keyboard */}
      <Text style={styles.label}>Latitude</Text>
      <TextInput 
        placeholder=" "
        value={String(restaurant.lat || '')} 
        keyboardType="numeric" 
        onChangeText={(t) => handleLocationChange('lat', t.replace(/[^0-9]/g, ''))} 
        style={[styles.input, locationErrors.lat && { borderColor: 'red' }]} 
      />
      {locationErrors.lat ? <Text style={styles.validationError}>{locationErrors.lat}</Text> : null}

      <Text style={styles.label}>Longitude</Text>
      <TextInput 
        placeholder=" "
        value={String(restaurant.lng || '')} 
        keyboardType="numeric" 
        onChangeText={(t) => handleLocationChange('lng', t.replace(/[^0-9]/g, ''))} 
        style={[styles.input, locationErrors.lng && { borderColor: 'red' }]} 
      />
      {locationErrors.lng ? <Text style={styles.validationError}>{locationErrors.lng}</Text> : null}
      {/* Operating hours selection using custom dropdowns */}
      <Text style={styles.label}>Opening Hour</Text>
      <View style={styles.timeRow}>
        <View style={styles.pickerBoxSmall}>
            <CustomDropdown selectedValue={restaurant.openHour} onValueChange={(v) => setRestaurant(p => ({...p, openHour: v}))} options={hourOptions} placeholder="HH" />
        </View>
        <Text style={{fontSize: 20}}>:</Text>
        <View style={styles.pickerBoxSmall}>
            <CustomDropdown selectedValue={restaurant.openMin} onValueChange={(v) => setRestaurant(p => ({...p, openMin: v}))} options={minuteOptions} placeholder="MM" />
        </View>
      </View>

      <Text style={styles.label}>Closing Hour</Text>
      <View style={styles.timeRow}>
        <View style={styles.pickerBoxSmall}>
            <CustomDropdown selectedValue={restaurant.closeHour} onValueChange={(v) => setRestaurant(p => ({...p, closeHour: v}))} options={hourOptions} placeholder="HH" />
        </View>
        <Text style={{fontSize: 20}}>:</Text>
        <View style={styles.pickerBoxSmall}>
            <CustomDropdown selectedValue={restaurant.closeMin} onValueChange={(v) => setRestaurant(p => ({...p, closeMin: v}))} options={minuteOptions} placeholder="MM" />
        </View>
      </View>
    {/* Category selection grid */}
      <Text style={styles.sectionTitle}>Categories</Text>
      <View style={styles.categoriesWrap}>
        {CATEGORY_OPTIONS.map(cat => (
          <Pressable key={cat} onPress={() => handleCategoryToggle(cat)} style={[styles.catBtn, restaurant.categories?.includes(cat) && styles.catSelected]}>
            <Text style={{ color: restaurant.categories?.includes(cat) ? colors.btnPrimaryText : colors.text }}>{cat}</Text>
          </Pressable>
        ))}
      </View>

        {/* Restaurant image upload component */}
      <Text style={styles.imageTitle}>Restaurant Image</Text>
      <ImageUpload 
        image={restaurant.image} 
        onImageChange={(img) => setRestaurant(p => ({...p, image: img}))} 
        onImageRemove={() => setRestaurant(p => ({...p, image: ''}))} 
      />
      {/* Add product section: Input fields for new menu items */}
      <Text style={styles.sectionTitle}>Add Menu Items</Text>
      <TextInput 
        placeholder="Product Name" 
        placeholderTextColor="#888" 
        value={tempProduct.name} 
        onChangeText={(t) => setTempProduct(p => ({...p, name: t}))} 
        style={styles.input} 
      />
      
      <TextInput 
        placeholder="Price" 
        placeholderTextColor="#888" 
        keyboardType="numeric" 
        value={String(tempProduct.price || '')} 
        onChangeText={(t) => setTempProduct(p => ({...p, price: t.replace(/[^0-9]/g, '')}))} 
        style={styles.input} 
      />
      
      <TextInput 
        placeholder="Description" 
        placeholderTextColor="#888" 
        value={tempProduct.description} 
        onChangeText={(t) => setTempProduct(p => ({...p, description: t}))} 
        style={[styles.input, { height: 80 }]}
        multiline={true}
        numberOfLines={3}
        textAlignVertical="top"
      />

      <View style={styles.pickerBoxFull}>
          <CustomDropdown selectedValue={tempProduct.category} onValueChange={(v) => setTempProduct(p => ({...p, category: v}))} options={productCategoryOptions} placeholder="Select category..." />
      </View>
      {/* Button to add the product to the local restaurant list */}
      {productError ? <Text style={styles.validationError}>{productError}</Text> : null}
      <Pressable onPress={handleAddProduct} style={styles.addBtn}>
        <Text style={{ color: 'white' ,fontWeight: 'bold' }}>Add Item</Text>
      </Pressable>
        {/* Preview of products added so far */}
      {restaurant.products?.map((p, i) => <Text key={i} style={styles.productItem}>• {p.name} ({p.category}) - ₪{p.price}</Text>)}
      {/* Final submission button */}
      <Pressable onPress={onSubmit} style={styles.saveBtn}>
        <Text style={{ color: 'white' }}>Save Restaurant</Text>
      </Pressable>
    </ScrollView>
  );
}