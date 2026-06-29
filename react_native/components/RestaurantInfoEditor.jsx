import React from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

import { CATEGORY_OPTIONS } from '../utils/ownerHomeHelpers';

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
                value={String(restaurant.lat)}
                onChangeText={(t) => handleLocationChange('lat', t)}
                placeholder="Lat"
                keyboardType="numeric"
            />
            {errors.lat && <Text style={styles.error}>{errors.lat}</Text>}

            <TextInput
                style={styles.input}
                value={String(restaurant.lng)}
                onChangeText={(t) => handleLocationChange('lng', t)}
                placeholder="Lng"
                keyboardType="numeric"
            />
            {errors.lng && <Text style={styles.error}>{errors.lng}</Text>}

            <Text style={styles.label}>Opening Hour</Text>

            <View style={styles.timeRow}>

                <View style={styles.smallPicker}>
                    <Picker
                        selectedValue={restaurant.openHour}
                        onValueChange={(val) =>
                            setRestaurant(prev => ({ ...prev, openHour: val }))
                        }
                        style={styles.picker}
                    >
                        {Array.from({ length: 24 }, (_, i) => (
                            <Picker.Item
                                key={i}
                                label={i.toString().padStart(2, '0')}
                                value={i}
                                color="black"
                            />
                        ))}
                    </Picker>
                </View>

                <View style={styles.smallPicker}>
                    <Picker
                        selectedValue={restaurant.openMin}
                        onValueChange={(val) =>
                            setRestaurant(prev => ({ ...prev, openMin: val }))
                        }
                        style={styles.picker}
                    >
                        {Array.from({ length: 60 }, (_, i) => (
                            <Picker.Item
                                key={i}
                                label={i.toString().padStart(2, '0')}
                                value={i}
                                color="black"
                            />
                        ))}
                    </Picker>
                </View>

            </View>

            <Text style={styles.label}>Closing Hour</Text>

            <View style={styles.timeRow}>

                <View style={styles.smallPicker}>
                    <Picker
                        selectedValue={restaurant.closeHour}
                        onValueChange={(val) =>
                            setRestaurant(prev => ({ ...prev, closeHour: val }))
                        }
                        style={styles.picker}
                    >
                        {Array.from({ length: 24 }, (_, i) => (
                            <Picker.Item
                                key={i}
                                label={i.toString().padStart(2, '0')}
                                value={i}
                                color="black"
                            />
                        ))}
                    </Picker>
                </View>

                <View style={styles.smallPicker}>
                    <Picker
                        selectedValue={restaurant.closeMin}
                        onValueChange={(val) =>
                            setRestaurant(prev => ({ ...prev, closeMin: val }))
                        }
                        style={styles.picker}
                    >
                        {Array.from({ length: 60 }, (_, i) => (
                            <Picker.Item
                                key={i}
                                label={i.toString().padStart(2, '0')}
                                value={i}
                                color="black"
                            />
                        ))}
                    </Picker>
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

const styles = {
    card: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        marginBottom: 15
    },
    timeRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
        alignItems: 'center',
    },
    smallPicker: {
        width: 90,
        height: 60,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 20,
        justifyContent: 'center',
        overflow: 'hidden',
    },
    picker: {
        height: 45,
        width: 90,
        color: 'black',
        transform: [{ scaleY: 0.9 }]
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 10
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 10,
        borderRadius: 8,
        marginBottom: 8,
        color: 'black'
    },
    label: {
        fontWeight: '600',
        marginTop: 10,
        marginBottom: 5
    },
    pickerBox: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        marginBottom: 10,
        overflow: 'hidden'
    },
    catWrap: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8
    },
    catBtn: {
        padding: 8,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        marginRight: 5,
        marginBottom: 5
    },
    catActive: {
        backgroundColor: '#00c2e8',
        borderColor: '#00c2e8'
    },
    imageBtn: {
        backgroundColor: '#eee',
        padding: 10,
        borderRadius: 10,
        marginTop: 10,
        alignItems: 'center'
    },
    previewWrapper: {
        alignItems: 'center',
        marginTop: 10
    },
    previewImage: {
        width: 100,
        height: 100,
        borderRadius: 50
    },
    button: {
        backgroundColor: '#00c2e8',
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 15
    },
    buttonText: {
        color: '#fff',
        fontWeight: '700'
    },
    error: {
        color: 'red',
        fontSize: 12,
        marginBottom: 5
    }
};