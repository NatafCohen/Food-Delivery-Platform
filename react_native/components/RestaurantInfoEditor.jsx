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
import { RestaurantInfoEditorStyles as styles } from '../styles/RestaurantInfoEditorStyles';
import { CATEGORY_OPTIONS } from '../utils/ownerHomeHelpers';

const CustomDropdown = ({ selectedValue, onValueChange, options, placeholder }) => {
    const [modalVisible, setModalVisible] = useState(false);
    const selectedLabel = options.find(opt => opt.value === selectedValue)?.label;
  
    return (
      <>
        <TouchableOpacity style={styles.dropdownButton} onPress={() => setModalVisible(true)}>
          <Text style={{ color: selectedLabel !== undefined ? 'black' : '#888', textAlign: 'center' }}>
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
    handleLocationChange,
    handleUpdateRestaurant,
    handleRestaurantImageChange
}) {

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

    return (
        <View style={styles.card}>

            <Text style={styles.title}>Restaurant Info</Text>

            <TextInput
                style={styles.input}
                value={restaurant.name}
                onChangeText={(t) =>
                    setRestaurant({ ...restaurant, name: t })
                }
                placeholder="Name"
            />

            <TextInput
                style={styles.input}
                value={restaurant.address}
                onChangeText={(t) =>
                    setRestaurant({ ...restaurant, address: t })
                }
                placeholder="Address"
            />

            <TextInput
                style={styles.input}
                value={String(restaurant.lat || '')}
                onChangeText={(t) => handleLocationChange('lat', t)}
                placeholder="Lat"
                keyboardType="numeric"
            />
            {errors.lat && <Text style={styles.error}>{errors.lat}</Text>}

            <TextInput
                style={styles.input}
                value={String(restaurant.lng || '')}
                onChangeText={(t) => handleLocationChange('lng', t)}
                placeholder="Lng"
                keyboardType="numeric"
            />
            {errors.lng && <Text style={styles.error}>{errors.lng}</Text>}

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
                            color: restaurant.categories.includes(cat)
                                ? 'white'
                                : 'black'
                        }}>
                            {cat}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <TouchableOpacity
                style={styles.imageBtn}
                onPress={handleRestaurantImageChange}
            >
                <Text>📷 Change Restaurant Image</Text>
            </TouchableOpacity>

            {restaurant.image ? (
                <View style={styles.previewWrapper}>
                    <Image
                        source={{ uri: restaurant.image }}
                        style={styles.previewImage}
                    />
                </View>
            ) : null}

            <TouchableOpacity
                style={styles.button}
                onPress={handleUpdateRestaurant}
            >
                <Text style={styles.buttonText}>Save Restaurant</Text>
            </TouchableOpacity>

        </View>
    );
}