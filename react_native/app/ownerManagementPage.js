import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Button, Alert, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch';
import { validateLatitude, validateLongitude } from '../utils/validators';
import RestaurantInfoEditor from '../components/RestaurantInfoEditor';
import ProductManager from '../components/ProductManager';

export default function OwnerManagement() {
    const { id } = useLocalSearchParams ();

    const [restaurant, setRestaurant] = useState({
        name: '',
        address: '',
        lat: '',
        lng: '',
        openHour: 0,
        openMin: 0,
        closeHour: 0,
        closeMin: 0,
        categories: [],
        image: ''
    });

    const [products, setProducts] = useState([]);

    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        description: '',
        category: '',
        image: ''
    });

    const [editingProduct, setEditingProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState({});

    const categoryOrder = ['Starters', 'Mains', 'Desserts', 'Drinks'];

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);

            const token = await AsyncStorage.getItem('token');

            const res = await AuthenticatedFetch(
                `/api/restaurants/${id}`,
                token
            );
            const data = await res.json();

            const openTime = data.openingHours?.open || '00:00';
            const closeTime = data.openingHours?.close || '00:00';
            const [oH, oM] = openTime.split(':').map(Number);
            const [cH, cM] = closeTime.split(':').map(Number);

            setRestaurant({
                name: data.name || '',
                address: data.address || '',
                lat: data.location?.lat ? String(data.location.lat) : '',
                lng: data.location?.lng ? String(data.location.lng) : '',
                openHour: oH || 0,
                openMin: oM || 0,
                closeHour: cH || 0,
                closeMin: cM || 0,
                categories: data.categories || [],
                image: data.image || ''
            });

            const prodRes = await AuthenticatedFetch(
                `/api/restaurants/${id}/products`,
                token
            );

            const prodData = await prodRes.json();
            setProducts(prodData);

        } catch (err) {
            Alert.alert('Error', 'Error loading data');
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleInputChange = (name, value) => {
        setRestaurant(prev => ({ ...prev, [name]: value }));

        let errorMsg = '';
        if (!value?.toString().trim()) {
            errorMsg = 'This field is required.';
        } else if (name === 'lat') {
            errorMsg = validateLatitude(value);
        } else if (name === 'lng') {
            errorMsg = validateLongitude(value);
        }

        setErrors(prev => ({ ...prev, [name]: errorMsg }));
    };

    const handleProductImageChange = async (isUpdate) => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.5,
            base64: true,
        });

        if (result.canceled) return;

        const base64Image = `data:image/jpeg;base64,${result.assets[0].base64}`;

        if (isUpdate) {
            setEditingProduct(prev => ({ ...prev, image: base64Image }));
        } else {
            setNewProduct(prev => ({ ...prev, image: base64Image }));
        }
    };

    const pickResImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
        base64: true,
    });

    if (result.canceled) return;

    const base64Image = `data:image/jpeg;base64,${result.assets[0].base64}`;

    setRestaurant(prev => ({
        ...prev,
        image: base64Image,
    }));
};
    

    const handleUpdateRestaurant = async () => {
        if (errors.lat || errors.lng) return;

        const token = await AsyncStorage.getItem('token');

        const formattedOpen = `${String(restaurant.openHour || 0).padStart(2, '0')}:${String(restaurant.openMin || 0).padStart(2, '0')}`;
        const formattedClose = `${String(restaurant.closeHour || 0).padStart(2, '0')}:${String(restaurant.closeMin || 0).padStart(2, '0')}`;

        const body = {
            name: restaurant.name,
            address: restaurant.address,
            location: {
                lat: parseFloat(restaurant.lat),
                lng: parseFloat(restaurant.lng)
            },
            openingHours: {
                open: formattedOpen,
                close: formattedClose
            },
            categories: restaurant.categories,
            image: restaurant.image || '/images/defaultRestaurant.png'
        };

        const res = await AuthenticatedFetch(
            `/api/restaurants/${id}`,
            token,
            {
                method: 'PATCH',
                body: JSON.stringify(body)
            }
        );

        if (!res.ok) {
            Alert.alert("Error", "Failed to update restaurant");
            return;
        }

        const updated = await res.json().catch(() => null);

        if (updated) {
            const upOpen = updated.openingHours?.open || '00:00';
            const upClose = updated.openingHours?.close || '00:00';
            const [uOH, uOM] = upOpen.split(':').map(Number);
            const [uCH, uCM] = upClose.split(':').map(Number);

            setRestaurant({
                name: updated.name || '',
                address: updated.address || '',
                lat: updated.location?.lat ? String(updated.location.lat) : '',
                lng: updated.location?.lng ? String(updated.location.lng) : '',
                openHour: uOH || 0,
                openMin: uOM || 0,
                closeHour: uCH || 0,
                closeMin: uCM || 0,
                categories: updated.categories || [],
                image: updated.image || ''
            });
        }
        fetchData();
        router.back();
    };

    const handleSaveProduct = async (isUpdate) => {
        const token = await AsyncStorage.getItem('token');

        const data = isUpdate ? editingProduct : newProduct;

        await AuthenticatedFetch(
            `/api/restaurants/${id}/products/${isUpdate ? editingProduct.id : ''}`,
            token,
            {
                method: isUpdate ? 'PATCH' : 'POST',
                body: JSON.stringify(data)
            }
        );

        setEditingProduct(null);
        setNewProduct({
            name: '',
            price: '',
            description: '',
            category: '',
            image: ''
        });

        fetchData();
    };

    const handleDeleteProduct = async (pid) => {
        const token = await AsyncStorage.getItem('token');

        await AuthenticatedFetch(
            `/api/restaurants/${id}/products/${pid}`,
            token,
            { method: 'DELETE' }
        );

        fetchData();
    };

    if (loading) {
        return (
            <View style={{ padding: 20 }}>
                <Text>Loading...</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView style={{ padding: 16 }}>

                <TouchableOpacity 
                    onPress={() => router.back()}
                    style={{ alignSelf: 'flex-start', paddingBottom: 15, paddingRight: 15 }}
                >
                    <Text style={{ color: '#00C2E8', fontSize: 18, fontWeight: 'bold' }}>
                        ← Back
                    </Text>
                </TouchableOpacity>

                <RestaurantInfoEditor
                    restaurant={restaurant}
                    setRestaurant={setRestaurant}
                    errors={errors}
                    handleInputChange={handleInputChange}
                    handleUpdateRestaurant={handleUpdateRestaurant}
                    pickResImage={pickResImage}
                />

                <ProductManager
                    products={products}
                    categoryOrder={categoryOrder}
                    editingProduct={editingProduct}
                    setEditingProduct={setEditingProduct}
                    newProduct={newProduct}
                    setNewProduct={setNewProduct}
                    handleSaveProduct={handleSaveProduct}
                    handleDeleteProduct={handleDeleteProduct}
                    handleProductImageChange={handleProductImageChange}
                />

            </ScrollView>
        </SafeAreaView>
    );
}