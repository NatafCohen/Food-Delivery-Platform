import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    Modal,
    ScrollView
} from 'react-native';
import { RestaurantInfoEditorStyles } from '../styles/RestaurantInfoEditorStyles';
import { CATEGORY_OPTIONS } from '../utils/ownerHomeHelpers';
import { useTheme } from '../context/ThemeContext';

const CustomDropdown = ({ selectedValue, onValueChange, options, placeholder }) => {
    const { colors } = useTheme();
    const styles = RestaurantInfoEditorStyles(colors);
    const [modalVisible, setModalVisible] = useState(false);
    const selectedLabel = options.find(opt => opt.value === selectedValue)?.label;

    return (
      <>
        <TouchableOpacity style={styles.dropdownButton} onPress={() => setModalVisible(true)}>
          <Text style={{ color: selectedLabel !== undefined ? colors.text : '#888', textAlign: 'center' }}>
            {selectedLabel !== undefined ? selectedLabel : placeholder}
          </Text>
        </TouchableOpacity>
  
        <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
          <TouchableOpacity style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
            <View style={styles.modalContent}>
              <ScrollView showsVerticalScrollIndicator={false}>
                {options.map(opt => (
                  <TouchableOpacity 
                    key={opt.value} 
                    style={styles.modalOption}
                    onPress={() => {
                      onValueChange(opt.value);
                      setModalVisible(false);
                    }}
                  >
                    <Text style={[styles.modalOptionText, selectedValue === opt.value && { color: '#00C2E8', fontWeight: 'bold' }]}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </TouchableOpacity>
        </Modal>
      </>
    );
};

export default function RestaurantInfoEditor({
    restaurant,
    setRestaurant,
    errors,
    handleInputChange,
    handleUpdateRestaurant,
    pickResImage
}) {
    const { colors } = useTheme();
    const styles = RestaurantInfoEditorStyles(colors);
    const toggleCategory = (cat) => {
        const exists = restaurant.categories.includes(cat);

        setRestaurant(prev => ({
            ...prev,
            categories: exists
                ? prev.categories.filter(c => c !== cat)
                : [...prev.categories, cat]
        }));
    };

    const hourOptions = Array.from({ length: 24 }, (_, i) => ({ label: i.toString().padStart(2, '0'), value: i }));
    const minuteOptions = Array.from({ length: 60 }, (_, i) => ({ label: i.toString().padStart(2, '0'), value: i }));
    const imageMapping = {
    '/images/defaultRestaurant.png': require('../assets/images/defaultRestaurant.png'),
    };

    const fallbackImage = require('../assets/images/defaultRestaurant.png');


    return (
        <View style={styles.card}>

            <Text style={styles.title}>Restaurant Info</Text>

            <TextInput
                style={styles.input}
                value={restaurant.name}
                onChangeText={(t) =>
                    handleInputChange('name', t)
                }
                placeholder="Name"
            />
            {errors.name && <Text style={{ color: 'red', fontSize: 12, marginBottom: 10 }}>{errors.name}</Text>}

            <TextInput
                style={styles.input}
                value={restaurant.address}
                onChangeText={(t) =>
                    handleInputChange('address', t)
                }
                placeholder="Address"
            />
            {errors.address && <Text style={{ color: 'red', fontSize: 12, marginBottom: 10 }}>{errors.address}</Text>}

            <TextInput
                style={styles.input}
                value={String(restaurant.lat || '')}
                onChangeText={(t) => handleInputChange('lat', t)}
                placeholder="Lat"
                keyboardType="numeric"
            />
            {errors.lat && <Text style={{ color: 'red', fontSize: 12, marginBottom: 10 }}>{errors.lat}</Text>}

            <TextInput
                style={styles.input}
                value={String(restaurant.lng || '')}
                onChangeText={(t) => handleInputChange('lng', t)}
                placeholder="Lng"
                keyboardType="numeric"
            />
            {errors.lng && <Text style={{ color: 'red', fontSize: 12, marginBottom: 10 }}>{errors.lng}</Text>}

            <Text style={styles.label}>Opening Hour</Text>

            <View style={styles.timeRow}>
                <View style={styles.smallPicker}>
                    <CustomDropdown 
                        selectedValue={restaurant.openHour} 
                        onValueChange={(val) => setRestaurant(prev => ({ ...prev, openHour: val }))} 
                        options={hourOptions} 
                        placeholder="HH" 
                    />
                </View>
                <Text style={{fontSize: 20}}>:</Text>
                <View style={styles.smallPicker}>
                    <CustomDropdown 
                        selectedValue={restaurant.openMin} 
                        onValueChange={(val) => setRestaurant(prev => ({ ...prev, openMin: val }))} 
                        options={minuteOptions} 
                        placeholder="MM" 
                    />
                </View>
            </View>

            <Text style={styles.label}>Closing Hour</Text>

            <View style={styles.timeRow}>
                <View style={styles.smallPicker}>
                    <CustomDropdown 
                        selectedValue={restaurant.closeHour} 
                        onValueChange={(val) => setRestaurant(prev => ({ ...prev, closeHour: val }))} 
                        options={hourOptions} 
                        placeholder="HH" 
                    />
                </View>
                <Text style={{fontSize: 20}}>:</Text>
                <View style={styles.smallPicker}>
                    <CustomDropdown 
                        selectedValue={restaurant.closeMin} 
                        onValueChange={(val) => setRestaurant(prev => ({ ...prev, closeMin: val }))} 
                        options={minuteOptions} 
                        placeholder="MM" 
                    />
                </View>
            </View>

            <Text style={styles.sectionTitle}>Categories</Text>

            <View style={styles.catWrap}>
                {CATEGORY_OPTIONS.map(cat => (
                    <TouchableOpacity
                        key={cat}
                        onPress={() => toggleCategory(cat)}
                        style={[
                            styles.catBtn,
                            restaurant.categories.includes(cat) && styles.catActive
                        ]}
                    >
                        <Text style={{
                            color: colors.text
                        }}>
                            {cat}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <TouchableOpacity
                style={styles.imageBtn}
                onPress={pickResImage}
            >
                <Text style = {{color: colors.text , padding: 5}}>📷 Change Restaurant Image</Text>
            </TouchableOpacity>
                <View style={styles.previewWrapper}>
            <Image
                source={
                    !restaurant.image
                    ? fallbackImage
                    : restaurant.image.startsWith('data:')
                        ? { uri: restaurant.image }
                        : imageMapping[restaurant.image] || fallbackImage
                }
                style={styles.previewImage}
                />
                </View>

            <TouchableOpacity
                style={styles.button}
                onPress={handleUpdateRestaurant}
            >
                <Text style={styles.buttonText}>Save Restaurant</Text>
            </TouchableOpacity>

        </View>
    );
}