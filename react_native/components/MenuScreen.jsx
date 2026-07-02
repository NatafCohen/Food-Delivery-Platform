import React, { useState, useEffect, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Modal, Text, SectionList, TouchableOpacity, Image, ImageBackground, ActivityIndicator, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch'; 
import { ProductDetailsModal, AddToCartModal, LoginRequiredModal, groupMenuByCategory, CATEGORIES_ORDER } from './MenuModals';
import { API_URL } from '../apiConfig';
import { RestaurantStatusBadge } from './RestaurantCard';
import { useAuth } from '../context/AuthContext';
import { useCartContext } from '../context/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { menuScreenStyles } from '../styles/menuScreenStyles';
import { useTheme } from '../context/ThemeContext';

export default function MenuScreen({ visible, onClose, restaurantId, isFavorite, onToggleFavorite }) {
    const { colors } = useTheme();
    const styles = menuScreenStyles(colors);
    const [menu, setMenu] = useState([]);
    const navigation = useNavigation();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [restaurant, setRestaurant] = useState(null);
    const sectionListRef = useRef(null);
    const { user } = useAuth(); 
    
    const { cart, addToCart, restaurantId: cartRestaurantId } = useCartContext();

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [addingProduct, setAddingProduct] = useState(null);
    const [showLoginPrompt, setShowLoginPrompt] = useState(false);

    const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    useEffect(() => {
        if (!visible || !restaurantId) return;
        
        const fetchData = async () => {
            setIsLoading(true);
            try {
                const [menuRes, restRes] = await Promise.all([
                    AuthenticatedFetch(`/api/restaurants/${restaurantId}/products`),
                    AuthenticatedFetch(`/api/restaurants/${restaurantId}`)
                ]);
                if (menuRes.ok) setMenu(await menuRes.json());
                if (restRes.ok) setRestaurant(await restRes.json());
            } catch (error) { 
                console.error(error); 
            } finally { 
                setIsLoading(false); 
            }
        };
        fetchData();
    }, [restaurantId, visible]);

    const grouped = groupMenuByCategory(menu);
    const sections = CATEGORIES_ORDER.map(cat => ({
        title: cat,
        data: grouped[cat] || []
    })).filter(s => s.data.length > 0);

    const scrollToCategory = (index) => {
        sectionListRef.current?.scrollToLocation({ 
            sectionIndex: index, 
            itemIndex: 0, 
            animated: true,
            viewPosition: 0 
        });
    };

    const handleAction = async (product, action) => {
        if (!user) {
            setShowLoginPrompt(true);
            return;
        }

        if (action === 'details') {
            try {
                const res = await AuthenticatedFetch(`/api/restaurants/${restaurantId}/products/${product.id}`);
                if (res.ok) {
                    const detailed = await res.json();
                    setSelectedProduct(detailed); 
                }
            } catch (err) {
                console.error("Failed to fetch product details", err);
            }
        } else if (action === 'add') {
            setAddingProduct(product);
        }
    };

    const renderHeader = () => {
        if (!restaurant) return null;
        
        return (
            <View style={styles.headerContainer}>
                <ImageBackground 
                    source={{ 
                        uri: restaurant.image?.startsWith('http') 
                        ? restaurant.image 
                        : `${API_URL}/${restaurant.image?.replace(/^\//, '')}` 
                    }}  
                    style={styles.restImageBackground}
                >
                    <View style={styles.headerOverlay}>
                        <View style={styles.titleRow}>
                            <Text style={styles.restName}>{restaurant.name}</Text>
                            {user && (
                                <Pressable 
                                    onPress={onToggleFavorite}
                                    style={styles.favoriteButton}
                                >
                                    <Ionicons 
                                        name={isFavorite ? "star" : "star-outline"} 
                                        size={28} 
                                        color={isFavorite ? "#FFC107" : "#fff"} 
                                    />
                                </Pressable>
                            )}
                        </View>
                        <View style={styles.categoryTagsRow}>
                            {restaurant.categories?.map((cat, index) => (
                                <View key={index} style={styles.categoryTag}>
                                    <Text style={styles.categoryTagText}>{cat}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                </ImageBackground>

                <View style={styles.restDetailsBox}>
                    <View style={styles.infoRow}>
                        <Text style={styles.restAddress}>📍{restaurant.address}</Text>
                        <Text style={styles.dot}> • </Text>
                        <RestaurantStatusBadge 
                            isOpen={!!restaurant.isOpen} 
                            closingSoon={!!restaurant.closingSoon} 
                        />
                        {restaurant.openingHours?.close && !restaurant.closingSoon && (
                            <>
                                <Text style={styles.dot}> • </Text>
                                <Text style={styles.closingTime}>
                                    Closes at {restaurant.openingHours.close}
                                </Text>
                            </>
                        )}
                    </View>
                </View>

                <View style={styles.categoryBarWrapper}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryBar}>
                        {sections.map((s, i) => (
                            <TouchableOpacity key={s.title} onPress={() => scrollToCategory(i)} style={styles.catBtn}>
                                <Text style={styles.catText}>{s.title}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            </View>
        );
    };

    return (
        <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={onClose}>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                        <Text style={styles.closeButtonText}>✕</Text>
                    </TouchableOpacity>

                    {isLoading ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color="#FF3254" />
                        </View>
                    ) : (
                        <SectionList
                            ref={sectionListRef}
                            sections={sections}
                            stickySectionHeadersEnabled={true}
                            contentContainerStyle={{ paddingBottom: 120 }}
                            ListHeaderComponent={renderHeader}
                            stickySectionHeadersEnabled={true}
                            keyExtractor={item => item.id.toString()}
                            renderSectionHeader={({ section: { title } }) => (
                                <Text style={styles.sectionHeader}>{title}</Text>
                            )}
                            renderItem={({ item }) => (
                                <View style={styles.productCard}>
                                    <TouchableOpacity 
                                        style={{ flexDirection: 'row', flex: 1 }} 
                                        onPress={() => setSelectedProduct(item)}
                                    >
                                        <Image 
                                            source={{ uri: item.image?.startsWith('http') ? item.image : `${API_URL}/${item.image?.replace(/^\//, '')}` }}  
                                            style={styles.productImage} 
                                        />
                                        <View style={styles.productInfo}>
                                            <Text style={styles.productName}>{item.name}</Text>
                                            <Text style={styles.productDescription} numberOfLines={2}>{item.description}</Text>
                                            <Text style={styles.productPrice}>₪{item.price}</Text>
                                        </View>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.addButton} onPress={() => handleAction(item, 'add')}>
                                        <Text style={styles.addButtonText}>+ Add</Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        />
                    )}
                </View>

                {cart.length > 0 && cartRestaurantId === restaurantId && (
                    <TouchableOpacity 
                        style={styles.floatingCartButton} 
                        onPress={() => {
                            onClose();
                            router.push('/CartScreen');
                        }}
                    >
                        <View style={styles.cartBadge}>
                            <Text style={styles.cartBadgeText}>{cartItemsCount}</Text>
                        </View>
                        <Text style={styles.floatingCartText}>View Order</Text>
                        <Text style={styles.floatingCartTotal}>₪{cartTotal}</Text>
                    </TouchableOpacity>
                )}

                <ProductDetailsModal visible={!!selectedProduct} product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={() => {setAddingProduct(selectedProduct); setSelectedProduct(null);}} />
                
                <AddToCartModal 
                    visible={!!addingProduct} 
                    product={addingProduct} 
                    onClose={() => setAddingProduct(null)} 
                    onConfirm={(note) => { 
                        addToCart(addingProduct, restaurantId, note); 
                        setAddingProduct(null); 
                    }} 
                />
                
                <LoginRequiredModal visible={showLoginPrompt} onClose={() => setShowLoginPrompt(false)} onLogin={() => { setShowLoginPrompt(false); onClose(); navigation.navigate('login'); }} />
            </View>
        </Modal>
    );
}