import React from 'react';
import { View, Text, Image, Pressable, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

// A reusable component for selecting and displaying an image, with support for removing it.
export default function ImageUpload({
    label,
    image,
    onImageChange,
    onImageRemove,
    previewStyle
}) {
// Requests media library permissions and launches the image picker
const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
        Alert.alert('Permission required', 'You need to allow access to photos');
        return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
        base64: true,
    });

    if (!result.canceled) {
        const asset = result.assets[0];
        // Returns the image as a base64 string if available, otherwise falls back to the URI
        onImageChange(
            asset.base64
                ? `data:image/jpeg;base64,${asset.base64}`
                : asset.uri
        );
    }
};


return (
        <View style={{ marginBottom: 12 }}>

            {label && (
                <Text style={{ fontWeight: 'bold', marginBottom: 8 }}>
                    {label}
                </Text>
            )}
            {/* Trigger area to open the image picker */}
            <Pressable
                onPress={pickImage}
                style={{
                    backgroundColor: '#ddd',
                    padding: 10,
                    borderRadius: 20,
                    alignItems: 'center'
                }}
            >
                <Text>📷 Upload Image</Text>
            </Pressable>
            {/* Display the image preview if an image is selected */}
            {image ? (
                <View style={{ marginTop: 10, alignItems: 'center' }}>
                    <View style={{ position: 'relative' }}>

                        <Image
                            source={{ uri: image }}
                            style={[
                                {
                                    width: 120,
                                    height: 120,
                                    borderRadius: 12
                                },
                                previewStyle
                            ]}
                        />
                        {/* Button to remove the currently selected image */}
                        <Pressable
                            onPress={onImageRemove}
                            style={{
                                position: 'absolute',
                                top: -8,
                                right: -8,
                                backgroundColor: '#333',
                                width: 24,
                                height: 24,
                                borderRadius: 12,
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <Text style={{ color: 'white', fontSize: 12 }}>✕</Text>
                        </Pressable>

                    </View>
                </View>
            ) : null}

        </View>
    );
}