import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

const animationStyles = [
  { id: 1, name: '3D Rotate', icon: 'cube' },
  { id: 2, name: 'Zoom In/Out', icon: 'expand' },
  { id: 3, name: 'Pan & Tilt', icon: 'move' },
  { id: 4, name: 'Parallax', icon: 'layers' },
  { id: 5, name: 'Morph', icon: 'git-merge' },
  { id: 6, name: 'Particle', icon: 'sparkles' },
];

export default function VideoFromImageScreen() {
  const [selectedImages, setSelectedImages] = useState([]);
  const [selectedAnimation, setSelectedAnimation] = useState(null);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please allow access to your photos');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImages([...selectedImages, ...result.assets]);
    }
  };

  const handleGenerate = () => {
    if (selectedImages.length === 0) {
      Alert.alert('No image', 'Please select at least one image');
      return;
    }
    console.log('Generating video from images:', selectedImages);
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#f093fb', '#f5576c']}
        style={styles.header}
      >
        <Ionicons name="image" size={60} color="#fff" />
        <Text style={styles.headerTitle}>Video from Image</Text>
        <Text style={styles.headerSubtitle}>
          Transform static photos into animated videos
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Select Images</Text>

        <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
          <Ionicons name="cloud-upload" size={32} color="#f093fb" />
          <Text style={styles.uploadText}>Upload Photos</Text>
        </TouchableOpacity>

        {selectedImages.length > 0 && (
          <View style={styles.imageGrid}>
            {selectedImages.map((img, index) => (
              <View key={index} style={styles.imageContainer}>
                <Image source={{ uri: img.uri }} style={styles.thumbnail} />
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => {
                    setSelectedImages(selectedImages.filter((_, i) => i !== index));
                  }}
                >
                  <Ionicons name="close-circle" size={24} color="#f5576c" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        <Text style={styles.sectionTitle}>Animation Style</Text>
        <View style={styles.styleGrid}>
          {animationStyles.map((style) => (
            <TouchableOpacity
              key={style.id}
              style={[
                styles.styleCard,
                selectedAnimation === style.id && styles.styleCardSelected,
              ]}
              onPress={() => setSelectedAnimation(style.id)}
            >
              <Ionicons
                name={style.icon}
                size={32}
                color={selectedAnimation === style.id ? '#f093fb' : '#666'}
              />
              <Text
                style={[
                  styles.styleName,
                  selectedAnimation === style.id && styles.styleNameSelected,
                ]}
              >
                {style.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.generateButton}
          onPress={handleGenerate}
        >
          <LinearGradient
            colors={['#f093fb', '#f5576c']}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="play-circle" size={24} color="#fff" />
            <Text style={styles.buttonText}>Create Video</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    padding: 40,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 8,
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    marginTop: 20,
  },
  uploadButton: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#f093fb',
    borderStyle: 'dashed',
  },
  uploadText: {
    color: '#f093fb',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
  },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
  },
  imageContainer: {
    width: 100,
    height: 100,
    margin: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  removeButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
  },
  styleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  styleCard: {
    width: '48%',
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  styleCardSelected: {
    borderColor: '#f093fb',
    backgroundColor: '#1e2a4a',
  },
  styleName: {
    color: '#999',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
  styleNameSelected: {
    color: '#f093fb',
    fontWeight: 'bold',
  },
  generateButton: {
    marginTop: 32,
    marginBottom: 40,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#f093fb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonGradient: {
    flexDirection: 'row',
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 12,
  },
});
