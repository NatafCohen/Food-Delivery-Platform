import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, TextInput, Image } from 'react-native';
import { API_URL } from '../apiConfig';

export const CATEGORIES_ORDER = ['Starters', 'Mains', 'Desserts', 'Drinks'];

export const groupMenuByCategory = (menu = []) => {
    return menu.reduce((acc, product) => {
        const cat = product.category || 'Other';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(product);
        return acc;
    }, {});
};

export function ProductDetailsModal({ visible, product, onClose, onAdd }) {
    if (!product) return null;
    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Image source={{ 
                            uri: product.image?.startsWith('http') 
                            ? product.image 
                            : `${API_URL}/${product.image?.replace(/^\//, '')}` 
                        }}  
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


const styles = StyleSheet.create({
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    modalContent: { width: '80%', backgroundColor: '#fff', padding: 20, borderRadius: 20 },
    modalImage: { width: '100%', height: 150, borderRadius: 10 },
    modalTitle: { 
        fontSize: 22, 
        fontWeight: 'bold', 
        textAlign: 'center',
        color: '#333',
        marginBottom: 8 
    },
    modalSubtitle: { 
        fontSize: 16, 
        color: '#777', 
        textAlign: 'center',
        marginBottom: 20 
    },
    modalDesc: { marginBottom: 20 },
    btn: { backgroundColor: '#00c2e8', padding: 15, borderRadius: 30, alignItems: 'center' },
    btnText: { color: '#fff', fontWeight: 'bold' },
    backBtn: { backgroundColor: '#e6f7fc', marginTop: 10,padding: 15, borderRadius: 30, alignItems: 'center' },
    backBtnText: { color: '#008ba3', fontWeight: 'bold' },
    closeBtnText: { color: '#008ba3', fontWeight: 'bold' },
    closeBtn: { backgroundColor: '#e6f7fc', fontWeight: 'bold',marginTop: 10,padding: 15, borderRadius: 30, alignItems: 'center' },
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 20, padding: 20, marginTop: 10, marginBottom: 10 }
});