import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

const themes = [
  { id: 1, name: 'Classic', icon: 'snow', colors: ['#e74c3c', '#c0392b'] },
  { id: 2, name: 'Modern', icon: 'flash', colors: ['#3498db', '#2980b9'] },
  { id: 3, name: 'Fantasy', icon: 'sparkles', colors: ['#9b59b6', '#8e44ad'] },
  { id: 4, name: 'Tropical', icon: 'sunny', colors: ['#f39c12', '#e67e22'] },
  { id: 5, name: 'Elegant', icon: 'diamond', colors: ['#95a5a6', '#7f8c8d'] },
  { id: 6, name: 'Cozy', icon: 'flame', colors: ['#d35400', '#c0392b'] },
];

const musicOptions = [
  { id: 1, name: 'Jingle Bells', icon: 'musical-notes' },
  { id: 2, name: 'Silent Night', icon: 'moon' },
  { id: 3, name: 'Deck the Halls', icon: 'leaf' },
  { id: 4, name: 'Custom Music', icon: 'musical-note' },
];

export default function ChristmasCardScreen() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [selectedMusic, setSelectedMusic] = useState(null);
  const [greeting, setGreeting] = useState('');
  const [recipientName, setRecipientName] = useState('');

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please allow access to your photos');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0]);
    }
  };

  const handleGenerate = () => {
    if (!selectedTheme) {
      Alert.alert('No theme', 'Please select a card theme');
      return;
    }
    console.log('Creating card:', {
      selectedImage,
      selectedTheme,
      selectedMusic,
      greeting,
      recipientName,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#56ab2f', '#a8e063']}
        style={styles.header}
      >
        <Text style={styles.headerIcon}>🎄</Text>
        <Text style={styles.headerTitle}>Christmas Card Creator</Text>
        <Text style={styles.headerSubtitle}>
          Create beautiful animated holiday greeting cards
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Add Your Photo (Optional)</Text>

        <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
          {selectedImage ? (
            <View style={styles.imagePreview}>
              <Image source={{ uri: selectedImage.uri }} style={styles.previewImage} />
              <View style={styles.changeOverlay}>
                <Ionicons name="refresh" size={32} color="#fff" />
                <Text style={styles.changeText}>Change</Text>
              </View>
            </View>
          ) : (
            <>
              <Ionicons name="images" size={40} color="#56ab2f" />
              <Text style={styles.uploadText}>Add Photo</Text>
            </>
          )}
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Recipient Name</Text>
        <TextInput
          style={styles.textInput}
          placeholder="E.g., Dear Sarah..."
          placeholderTextColor="#999"
          value={recipientName}
          onChangeText={setRecipientName}
        />

        <Text style={styles.sectionTitle}>Your Greeting Message</Text>
        <TextInput
          style={[styles.textInput, styles.textInputMulti]}
          placeholder="Wishing you joy, peace, and happiness this holiday season..."
          placeholderTextColor="#999"
          multiline
          numberOfLines={4}
          value={greeting}
          onChangeText={setGreeting}
        />

        <Text style={styles.sectionTitle}>Choose Theme</Text>
        <View style={styles.themeGrid}>
          {themes.map((theme) => (
            <TouchableOpacity
              key={theme.id}
              style={[
                styles.themeCard,
                selectedTheme === theme.id && styles.themeCardSelected,
              ]}
              onPress={() => setSelectedTheme(theme.id)}
            >
              <LinearGradient
                colors={theme.colors}
                style={styles.themeGradient}
              >
                <Ionicons name={theme.icon} size={32} color="#fff" />
              </LinearGradient>
              <Text
                style={[
                  styles.themeName,
                  selectedTheme === theme.id && styles.themeNameSelected,
                ]}
              >
                {theme.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Background Music</Text>
        <View style={styles.musicGrid}>
          {musicOptions.map((music) => (
            <TouchableOpacity
              key={music.id}
              style={[
                styles.musicCard,
                selectedMusic === music.id && styles.musicCardSelected,
              ]}
              onPress={() => setSelectedMusic(music.id)}
            >
              <Ionicons
                name={music.icon}
                size={24}
                color={selectedMusic === music.id ? '#56ab2f' : '#999'}
              />
              <Text
                style={[
                  styles.musicName,
                  selectedMusic === music.id && styles.musicNameSelected,
                ]}
              >
                {music.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.generateButton}
          onPress={handleGenerate}
        >
          <LinearGradient
            colors={['#56ab2f', '#a8e063']}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="gift" size={24} color="#fff" />
            <Text style={styles.buttonText}>Create Card</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Text style={styles.infoIcon}>🎁</Text>
          <Text style={styles.infoText}>
            Your personalized Christmas card will be ready to share in seconds!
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
  uploadButton: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#56ab2f',
    borderStyle: 'dashed',
    overflow: 'hidden',
  },
  imagePreview: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  changeOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  changeText: {
    color: '#fff',
    fontSize: 14,
    marginTop: 8,
  },
  uploadText: {
    color: '#56ab2f',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
  },
  textInput: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#56ab2f',
  },
  textInputMulti: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  themeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  themeCard: {
    width: '31%',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    borderRadius: 12,
    overflow: 'hidden',
  },
  themeCardSelected: {
    borderColor: '#56ab2f',
  },
  themeGradient: {
    padding: 20,
    alignItems: 'center',
  },
  themeName: {
    color: '#999',
    fontSize: 12,
    textAlign: 'center',
    paddingVertical: 8,
    backgroundColor: '#16213e',
  },
  themeNameSelected: {
    color: '#56ab2f',
    fontWeight: 'bold',
  },
  musicGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  musicCard: {
    width: '48%',
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  musicCardSelected: {
    borderColor: '#56ab2f',
    backgroundColor: '#1e2a4a',
  },
  musicName: {
    color: '#999',
    fontSize: 13,
    marginLeft: 12,
    flex: 1,
  },
  musicNameSelected: {
    color: '#56ab2f',
    fontWeight: 'bold',
  },
  generateButton: {
    marginTop: 32,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#56ab2f',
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
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#56ab2f',
  },
  infoIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  infoText: {
    color: '#56ab2f',
    fontSize: 13,
    flex: 1,
  },
});
