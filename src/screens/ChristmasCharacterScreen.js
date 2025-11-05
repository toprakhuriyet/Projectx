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

const characters = [
  { id: 1, name: 'Santa Claus', icon: '🎅', color: '#e74c3c' },
  { id: 2, name: 'Mrs. Claus', icon: '🤶', color: '#c0392b' },
  { id: 3, name: 'Elf', icon: '🧝', color: '#27ae60' },
  { id: 4, name: 'Reindeer', icon: '🦌', color: '#d35400' },
  { id: 5, name: 'Snowman', icon: '⛄', color: '#3498db' },
  { id: 6, name: 'Angel', icon: '👼', color: '#f39c12' },
];

const backgrounds = [
  { id: 1, name: 'North Pole', icon: 'snow' },
  { id: 2, name: 'Fireplace', icon: 'flame' },
  { id: 3, name: 'Gift Factory', icon: 'gift' },
  { id: 4, name: 'Snowy Forest', icon: 'leaf' },
];

export default function ChristmasCharacterScreen() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [selectedBackground, setSelectedBackground] = useState(null);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please allow access to your photos');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0]);
    }
  };

  const handleGenerate = () => {
    if (!selectedImage) {
      Alert.alert('No photo', 'Please upload your photo first');
      return;
    }
    if (!selectedCharacter) {
      Alert.alert('No character', 'Please select a Christmas character');
      return;
    }
    console.log('Transforming to:', { selectedImage, selectedCharacter, selectedBackground });
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#eb3349', '#f45c43']}
        style={styles.header}
      >
        <Text style={styles.headerIcon}>🎅</Text>
        <Text style={styles.headerTitle}>Christmas Character Transform</Text>
        <Text style={styles.headerSubtitle}>
          Transform into your favorite Christmas character
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Upload Your Photo</Text>

        <TouchableOpacity style={styles.uploadCard} onPress={pickImage}>
          {selectedImage ? (
            <Image source={{ uri: selectedImage.uri }} style={styles.uploadedPhoto} />
          ) : (
            <>
              <Ionicons name="camera" size={48} color="#eb3349" />
              <Text style={styles.uploadText}>Take or Upload Photo</Text>
            </>
          )}
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Choose Your Character</Text>
        <View style={styles.characterGrid}>
          {characters.map((char) => (
            <TouchableOpacity
              key={char.id}
              style={[
                styles.characterCard,
                selectedCharacter === char.id && {
                  borderColor: char.color,
                  backgroundColor: `${char.color}20`,
                },
              ]}
              onPress={() => setSelectedCharacter(char.id)}
            >
              <Text style={styles.characterIcon}>{char.icon}</Text>
              <Text
                style={[
                  styles.characterName,
                  selectedCharacter === char.id && { color: char.color },
                ]}
              >
                {char.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Choose Background</Text>
        <View style={styles.backgroundGrid}>
          {backgrounds.map((bg) => (
            <TouchableOpacity
              key={bg.id}
              style={[
                styles.backgroundCard,
                selectedBackground === bg.id && styles.backgroundCardSelected,
              ]}
              onPress={() => setSelectedBackground(bg.id)}
            >
              <Ionicons
                name={bg.icon}
                size={28}
                color={selectedBackground === bg.id ? '#eb3349' : '#999'}
              />
              <Text
                style={[
                  styles.backgroundName,
                  selectedBackground === bg.id && styles.backgroundNameSelected,
                ]}
              >
                {bg.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.generateButton}
          onPress={handleGenerate}
        >
          <LinearGradient
            colors={['#eb3349', '#f45c43']}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="sparkles" size={24} color="#fff" />
            <Text style={styles.buttonText}>Transform Now</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.festiveBox}>
          <Text style={styles.festiveText}>
            ✨ Ho Ho Ho! Get ready for a magical transformation! ✨
          </Text>
        </View>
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
  headerIcon: {
    fontSize: 60,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
    textAlign: 'center',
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
  uploadCard: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#eb3349',
    borderStyle: 'dashed',
    overflow: 'hidden',
  },
  uploadedPhoto: {
    width: '100%',
    height: '100%',
  },
  uploadText: {
    color: '#eb3349',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
  },
  characterGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  characterCard: {
    width: '48%',
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  characterIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  characterName: {
    color: '#999',
    fontSize: 14,
    fontWeight: 'bold',
  },
  backgroundGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  backgroundCard: {
    width: '48%',
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  backgroundCardSelected: {
    borderColor: '#eb3349',
    backgroundColor: '#1e2a4a',
  },
  backgroundName: {
    color: '#999',
    fontSize: 13,
    marginTop: 8,
  },
  backgroundNameSelected: {
    color: '#eb3349',
    fontWeight: 'bold',
  },
  generateButton: {
    marginTop: 32,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#eb3349',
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
  festiveBox: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#eb3349',
  },
  festiveText: {
    color: '#eb3349',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
