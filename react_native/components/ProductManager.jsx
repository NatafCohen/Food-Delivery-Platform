import React from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    ScrollView,
    Alert,
    StyleSheet
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function ProductManager({
    products,
    categoryOrder,
    editingProduct,
    setEditingProduct,
    newProduct,
    setNewProduct,
    handleProductImageChange,
    handleSaveProduct,
    handleDeleteProduct
}) {

    const validateProduct = (product) => {
        if (!product.name?.trim()) return "Name is required";
        if (!product.price) return "Price is required";
        if (!product.category?.trim()) return "Category is required";
        return null;
    };

    const onAdd = () => {
        const error = validateProduct(newProduct);
        if (error) return Alert.alert("Error", error);
        handleSaveProduct(undefined, false);
    };

    const onUpdate = (e, prod) => {
        const error = validateProduct(prod);
        if (error) return Alert.alert("Error", error);
        handleSaveProduct(e, true);
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Menu Management</Text>

            {categoryOrder.map(cat => (
                <View key={cat} style={styles.categoryBlock}>
                    <Text style={styles.categoryTitle}>{cat}</Text>
                    {products
                        .filter(p => p.category === cat)
                        .map(prod => (
                            <View key={prod.id} style={styles.card}>
                                <TouchableOpacity style={styles.row} onPress={() => setEditingProduct(editingProduct?.id === prod.id ? null : prod)}>
                                    <Image source={{ uri: prod.image }} style={styles.image} />
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.name}>{prod.name}</Text>
                                        <Text style={styles.price}>₪{prod.price}</Text>
                                        <Text style={styles.desc}>{prod.description}</Text>
                                    </View>
                                    <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDeleteProduct(prod.id)}>
                                        <Text style={styles.deleteText}>Delete</Text>
                                    </TouchableOpacity>
                                </TouchableOpacity>

                                {editingProduct?.id === prod.id && (
                                    <View style={styles.editBox}>
                                        <TextInput style={styles.input} placeholder="Name" value={editingProduct.name} onChangeText={(t) => setEditingProduct({ ...editingProduct, name: t })} />
                                        <TextInput style={styles.input} placeholder="Price" keyboardType="numeric" value={String(editingProduct.price)} onChangeText={(t) => setEditingProduct({ ...editingProduct, price: t })} />
                                        <TextInput style={styles.input} placeholder="Description" value={editingProduct.description} onChangeText={(t) => setEditingProduct({ ...editingProduct, description: t })} />
                                        
                                        <View style={styles.pickerBox}>
                                            <Picker
                                                selectedValue={editingProduct.category}
                                                style={{ color: 'black' }}
                                                onValueChange={(val) => setEditingProduct({ ...editingProduct, category: val })}
                                            >
                                                <Picker.Item label="Select Category" value="" color="black" />
                                                {categoryOrder.map(c => <Picker.Item key={c} label={c} value={c} color="black" />)}
                                            </Picker>
                                        </View>

                                        <TouchableOpacity style={styles.imageBtn} onPress={() => handleProductImageChange(true)}>
                                            <Text>📷 Change Image</Text>
                                        </TouchableOpacity>
                                        {editingProduct.image && (
                                            <View style={styles.previewWrapper}>
                                                <Image source={{ uri: editingProduct.image }} style={styles.previewImage} />
                                            </View>
                                        )}
                                        <TouchableOpacity style={styles.updateBtn} onPress={() => onUpdate(null, editingProduct)}>
                                            <Text style={styles.updateText}>Update</Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            </View>
                        ))}
                </View>
            ))}

            <View style={styles.addBox}>
                <Text style={styles.subtitle}>Add New Product</Text>
                <TextInput style={styles.input} placeholder="Name" placeholderTextColor="black" value={newProduct.name} onChangeText={(t) => setNewProduct({ ...newProduct, name: t })} />
                <TextInput style={styles.input} placeholder="Price" placeholderTextColor="black" keyboardType="numeric" value={String(newProduct.price)} onChangeText={(t) => setNewProduct({ ...newProduct, price: t })} />
                <TextInput style={styles.input} placeholder="Description" placeholderTextColor="black" value={newProduct.description} onChangeText={(t) => setNewProduct({ ...newProduct, description: t })} />
                
                <View style={styles.pickerBox}>
                    <Picker
                        selectedValue={newProduct.category}
                        style={{ color: 'black' }}
                        onValueChange={(val) => setNewProduct({ ...newProduct, category: val })}
                    >
                        <Picker.Item label="Select Category" value="" color="black" />
                        {categoryOrder.map(c => <Picker.Item key={c} label={c} value={c} color="black" />)}
                    </Picker>
                </View>

                <TouchableOpacity style={styles.imageBtn} onPress={() => handleProductImageChange(false)}>
                    <Text>📷 Upload Image</Text>
                </TouchableOpacity>
                {newProduct.image && (
                    <View style={styles.previewWrapper}>
                        <Image source={{ uri: newProduct.image }} style={styles.previewImage} />
                    </View>
                )}
                <TouchableOpacity style={styles.addBtn} onPress={onAdd}>
                    <Text style={styles.addText}>+ Add Product</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 10 },
    title: { fontSize: 20, fontWeight: '800', marginBottom: 10 },
    categoryBlock: { marginBottom: 20 },
    categoryTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
    card: { backgroundColor: '#fff', borderRadius: 14, padding: 10, marginBottom: 10, elevation: 2 },
    row: { flexDirection: 'row', alignItems: 'center' },
    image: { width: 60, height: 60, borderRadius: 10, marginRight: 10 },
    name: { fontWeight: '700' },
    price: { color: '#444' },
    desc: { fontSize: 12, color: '#777' },
    deleteBtn: { backgroundColor: '#ffe5e5', padding: 6, borderRadius: 8 },
    deleteText: { color: '#ff3b3b', fontWeight: '700' },
    editBox: { marginTop: 10 },
    input: { backgroundColor: '#f4f4f4', padding: 10, borderRadius: 10, marginBottom: 8 },
    pickerBox: { backgroundColor: '#f4f4f4', borderRadius: 10, marginBottom: 8, overflow: 'hidden', justifyContent: 'center' },
    imageBtn: { backgroundColor: '#eee', padding: 10, borderRadius: 10, alignItems: 'center', marginBottom: 8 },
    updateBtn: { backgroundColor: '#00c2e8', padding: 12, borderRadius: 10, alignItems: 'center' },
    updateText: { color: '#fff', fontWeight: '700' },
    addBox: { marginTop: 10, backgroundColor: '#fff', padding: 15, borderRadius: 14 },
    subtitle: { fontSize: 16, fontWeight: '700', marginBottom: 10 },
    addBtn: { backgroundColor: '#28a745', padding: 12, borderRadius: 10, alignItems: 'center' },
    addText: { color: '#fff', fontWeight: '700' },
    previewWrapper: { alignItems: 'center', justifyContent: 'center', marginVertical: 10 },
    previewImage: { width: 90, height: 90, borderRadius: 45, borderWidth: 2, borderColor: '#ddd' }
});