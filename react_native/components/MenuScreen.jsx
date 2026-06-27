import React, { useState, useEffect, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Modal, Text, SectionList, TouchableOpacity, StyleSheet, Image, ImageBackground, ActivityIndicator, ScrollView } from 'react-native';
import { AuthenticatedFetch } from '../context/AuthenticatedFetch'; 
import { ProductDetailsModal, AddToCartModal, LoginRequiredModal, groupMenuByCategory, CATEGORIES_ORDER } from './MenuModals';
import { API_URL } from '../apiConfig';
import { RestaurantStatusBadge } from './RestaurantCard';
import { useAuth } from '../context/AuthContext';

export default function MenuScreen({ visible, onClose, restaurantId }) {
    const [menu, setMenu] = useState([]);
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(true);
    const [restaurant, setRestaurant] = useState(null);
    const sectionListRef = useRef(null);
    const { user } = useAuth(); 
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [addingProduct, setAddingProduct] = useState(null);
    const [showLoginPrompt, setShowLoginPrompt] = useState(false);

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
                        <Text style={styles.restName}>{restaurant.name}</Text>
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
                                        onPress={() => handleAction(item, 'details')}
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
                <ProductDetailsModal visible={!!selectedProduct} product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={() => {setAddingProduct(selectedProduct); setSelectedProduct(null);}} />
                <AddToCartModal visible={!!addingProduct} product={addingProduct} onClose={() => setAddingProduct(null)} onConfirm={(note) => { console.log(note); setAddingProduct(null); }} />
                <LoginRequiredModal visible={showLoginPrompt} onClose={() => setShowLoginPrompt(false)} onLogin={() => { setShowLoginPrompt(false); onClose(); navigation.navigate('login'); }} />
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
    modalContent: { height: '92%', backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, overflow: 'hidden' },
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    closeButton: { position: 'absolute', top: 15, right: 15, zIndex: 10, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 20, width: 36, height: 36, justifyContent: 'center', alignItems: 'center', elevation: 4 },
    closeButtonText: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    headerContainer: { backgroundColor: '#fff' },
    restImageBackground: { width: '100%', height: 220, justifyContent: 'flex-end' },
    headerOverlay: { backgroundColor: 'rgba(0,0,0,0.4)', padding: 20 },
    restName: { fontSize: 26, fontWeight: 'bold', marginBottom: 5, color: '#fff' },
    restDetailsBox: { padding: 20 },
    restAddress: { fontSize: 14, color: '#666', fontWeight: 'bold' },
    dot: { fontSize: 14, color: '#999', marginHorizontal: 4 },
    closingTime: { fontSize: 14, fontWeight: 'bold', color: '#666' },
    categoryBarWrapper: { borderBottomWidth: 1, borderBottomColor: '#f0f0f0', backgroundColor: '#fff' },
    categoryBar: { paddingHorizontal: 15, paddingVertical: 10, alignItems: 'center' },
    catBtn: { marginRight: 12, paddingVertical: 8, paddingHorizontal: 16, backgroundColor: '#eaf4f7', borderRadius: 20 },
    catText: { fontSize: 14, fontWeight: 'bold', color: '#4fa8c7' },
    sectionHeader: { fontSize: 20, fontWeight: 'bold', backgroundColor: '#fff', paddingHorizontal: 20, paddingVertical: 12, color: '#00c2e8' },
    productCard: { flexDirection: 'row', padding: 15, borderBottomWidth: 1, borderBottomColor: '#f7f7f7', alignItems: 'center', justifyContent: 'space-between' },
    productName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
    productDescription: { color: '#777', marginVertical: 6, fontSize: 13, lineHeight: 18 },
    productPrice: { fontWeight: 'bold', fontSize: 16, color: '#333', marginTop: 4 },
    productImage: { width: 80, height: 80, borderRadius: 10, marginRight: 15 },
    productInfo: { flex: 1, alignItems: 'flex-start' },
    addButton: { backgroundColor: '#eaf4f7', paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, marginLeft: 10, borderWidth: 1, borderColor: '#eee', elevation: 3 },
    addButtonText: { color: '#4fa8c7', fontWeight: 'bold', fontSize: 14 },
    categoryTagsRow: { flexDirection: 'row', flexWrap: 'wrap' },
    categoryTag: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginRight: 8 },
    categoryTagText: { fontSize: 12, color: '#fff', fontWeight: '600' },
    infoRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }
});