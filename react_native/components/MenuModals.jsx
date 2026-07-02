import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, TextInput, Image } from 'react-native';
import { API_URL } from '../apiConfig';
import { menuModalsStyles } from '../styles/menuModalsStyles';
import { useTheme } from '../context/ThemeContext';

export const CATEGORIES_ORDER = ['Starters', 'Mains', 'Desserts', 'Drinks'];

export const groupMenuByCategory = (menu = []) => {
    return menu.reduce((acc, product) => {
        const cat = product.category || 'Other';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(product);
        return acc;
    }, {});
};

const imageMapping = {
    '/images/defaultProduct.png': require('../assets/images/defaultProduct.png'),
    };

    const fallbackImage = require('../assets/images/defaultProduct.png');


export function ProductDetailsModal({ visible, product, onClose, onAdd }) {
    const { colors } = useTheme();
    const styles = menuModalsStyles(colors);
    if (!product) return null;
    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Image source={
                    !product.image
                    ? fallbackImage
                    : product.image.startsWith('data:')
                        ? { uri: product.image }
                        : imageMapping[product.image] || fallbackImage
                }
                            style={styles.modalImage} />
                    <Text style={styles.modalTitle}>{product.name}</Text>
                    <Text style={styles.modalDesc}>{product.description}</Text>
                    <TouchableOpacity style={styles.btn} onPress={onAdd}>
                        <Text style={styles.btnText}>Add to Cart ₪{product.price}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onClose} style={styles.closeBtn}><Text style={styles.closeBtnText}>Close</Text></TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}

export function AddToCartModal({ visible, product, onClose, onConfirm }) {
    const { colors } = useTheme();
    const styles = menuModalsStyles(colors);
    const [note, setNote] = useState('');
    if (!product) return null;
    return (
        <Modal visible={visible} transparent animationType="fade">
             <TouchableOpacity 
                style={styles.modalOverlay} 
                activeOpacity={1} 
                onPress={onClose} 
            >
                <TouchableOpacity 
                    style={styles.modalContent} 
                    activeOpacity={1} 
                    onPress={() => {}} 
                >
                    <Text style={styles.modalTitle}>Add to Cart</Text>
                    <Text style={styles.modalSubTitle}>Special Requests for {product.name}</Text>
                    <TextInput style={styles.input} placeholder="Notes..." placeholderTextColor="#555" value={note} onChangeText={setNote} />
                    <TouchableOpacity style={styles.btn} onPress={() => onConfirm(note)}><Text style={styles.btnText}>Confirm</Text></TouchableOpacity>
                    <TouchableOpacity onPress={onClose} style={styles.closeBtn}><Text style={styles.closeBtnText}>Cancel</Text></TouchableOpacity>
               </TouchableOpacity>
            </TouchableOpacity>
        </Modal>
    );
}

export function LoginRequiredModal({ visible, onClose, onLogin }) {
    const { colors } = useTheme();
    const styles = menuModalsStyles(colors);
    return (
        <Modal visible={visible} transparent animationType="fade">
            <TouchableOpacity 
                style={styles.modalOverlay} 
                activeOpacity={1} 
                onPress={onClose} 
            >
                <TouchableOpacity 
                    style={styles.modalContent} 
                    activeOpacity={1} 
                    onPress={() => {}} 
                >
                    <Text style={styles.modalTitle}>Login Required</Text>
                    <Text style={styles.modalSubtitle}>You need to log in first</Text>
                    
                    <TouchableOpacity style={styles.btn} onPress={onLogin}>
                        <Text style={styles.btnText}>Login</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.backBtn} onPress={onClose}>
                        <Text style={styles.backBtnText}>Back</Text>
                    </TouchableOpacity>
                </TouchableOpacity>
            </TouchableOpacity>
        </Modal>
    );
}