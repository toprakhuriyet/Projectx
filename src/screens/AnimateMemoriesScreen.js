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

const effectStyles = [
  { id: 1, name: 'Smile', icon: 'happy' },
  { id: 2, name: 'Blink', icon: 'eye' },
  { id: 3, name: 'Nod', icon: 'arrow-down' },
  { id: 4, name: 'Wave', icon: 'hand-left' },
  { id: 5, name: 'Talk', icon: 'chatbubbles' },
  { id: 6, name: 'Dance', icon: 'musical-notes' },
];

export default function AnimateMemoriesScreen() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedEffect, setSelectedEffect] = useState(null);
  const [audioEnabled, setAudioEnabled] = useState(false);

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
    if (!selectedImage) {
      Alert.alert('No image', 'Please select an image first');
      return;
    }
    if (!selectedEffect) {
      Alert.alert('No effect', 'Please select an animation effect');
      return;
    }
    console.log('Animating memory:', { selectedImage, selectedEffect, audioEnabled });
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#30cfd0', '#330867']}
        style={styles.header}
      >
        <Ionicons name="heart" size={60} color="#fff" />
        <Text style={styles.headerTitle}>Animate Your Memories</Text>
        <Text style={styles.headerSubtitle}>
          Bring your cherished photos to life
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Select Memory Photo</Text>

        <TouchableOpacity style={styles.uploadContainer} onPress={pickImage}>
          {selectedImage ? (
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: selectedImage.uri }} style={styles.imagePreview} />
              <TouchableOpacity
                style={styles.changeButton}
                onPress={pickImage}
              >
                <Ionicons name="refresh" size={24} color="#30cfd0" />
                <Text style={styles.changeText}>Change Photo</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.uploadPlaceholder}>
              <Ionicons name="cloud-upload" size={48} color="#30cfd0" />
              <Text style={styles.uploadText}>Upload Photo</Text>
              <Text style={styles.uploadHint}>Family photo, portrait, or any memory</Text>
            </View>
          )}
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Animation Effect</Text>
        <View style={styles.effectGrid}>
          {effectStyles.map((effect) => (
            <TouchableOpacity
              key={effect.id}
              style={[
                styles.effectCard,
                selectedEffect === effect.id && styles.effectCardSelected,
              ]}
              onPress={() => setSelectedEffect(effect.id)}
            >
              <Ionicons
                name={effect.icon}
                size={32}
                color={selectedEffect === effect.id ? '#30cfd0' : '#666'}
              />
              <Text
                style={[
                  styles.effectName,
                  selectedEffect === effect.id && styles.effectNameSelected,
                ]}
              >
                {effect.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.audioToggle}
          onPress={() => setAudioEnabled(!audioEnabled)}
        >
          <View style={styles.audioToggleLeft}>
            <Ionicons
              name={audioEnabled ? 'volume-high' : 'volume-mute'}
              size={24}
              color="#30cfd0"
            />
            <Text style={styles.audioToggleText}>Add Voice or Music</Text>
          </View>
          <View
            style={[
              styles.toggleSwitch,
              audioEnabled && styles.toggleSwitchActive,
            ]}
          >
            <View
              style={[
                styles.toggleKnob,
                audioEnabled && styles.toggleKnobActive,
              ]}
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.generateButton}
          onPress={handleGenerate}
        >
          <LinearGradient
            colors={['#30cfd0', '#330867']}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="play-circle" size={24} color="#fff" />
            <Text style={styles.buttonText}>Animate Memory</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.tipBox}>
          <Ionicons name="bulb" size={20} color="#30cfd0" />
          <Text style={styles.tipText}>
            <Text style={styles.tipBold}>Tip:</Text> Works best with clear facial photos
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
  uploadContainer: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#30cfd0',
  },
  uploadPlaceholder: {
    padding: 48,
    alignItems: 'center',
  },
  uploadText: {
    color: '#30cfd0',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
  },
  uploadHint: {
    color: '#999',
    fontSize: 13,
    marginTop: 8,
  },
  imagePreviewContainer: {
    position: 'relative',
  },
  imagePreview: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  changeButton: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: 'rgba(26, 26, 46, 0.9)',
    flexDirection: 'row',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  changeText: {
    color: '#30cfd0',
    marginLeft: 8,
    fontWeight: 'bold',
  },
  effectGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  effectCard: {
    width: '31%',
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  effectCardSelected: {
    borderColor: '#30cfd0',
    backgroundColor: '#1e2a4a',
  },
  effectName: {
    color: '#999',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
  effectNameSelected: {
    color: '#30cfd0',
    fontWeight: 'bold',
  },
  audioToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#30cfd0',
  },
  audioToggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  audioToggleText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 12,
  },
  toggleSwitch: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#333',
    padding: 2,
    justifyContent: 'center',
  },
  toggleSwitchActive: {
    backgroundColor: '#30cfd0',
  },
  toggleKnob: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  toggleKnobActive: {
    alignSelf: 'flex-end',
  },
  generateButton: {
    marginTop: 32,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#30cfd0',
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
  tipBox: {
    flexDirection: 'row',
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 40,
  },
  tipText: {
    color: '#999',
    fontSize: 13,
    marginLeft: 12,
    flex: 1,
  },
  tipBold: {
    color: '#30cfd0',
    fontWeight: 'bold',
  },
});
