import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const videoStyles = [
  { id: 1, name: 'Cinematic', icon: 'film' },
  { id: 2, name: 'Sci-Fi', icon: 'planet' },
  { id: 3, name: 'Fantasy', icon: 'sparkles' },
  { id: 4, name: 'Action', icon: 'flash' },
  { id: 5, name: 'Drama', icon: 'heart' },
  { id: 6, name: 'Futuristic', icon: 'rocket' },
];

export default function AIVideoGeneratorScreen() {
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [duration, setDuration] = useState(5);

  const handleGenerate = () => {
    // AI video generation logic will be implemented here
    console.log('Generating video with:', { prompt, selectedStyle, duration });
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <Ionicons name="videocam" size={60} color="#fff" />
        <Text style={styles.headerTitle}>AI Video Generator</Text>
        <Text style={styles.headerSubtitle}>
          Create stunning cinematic videos with AI
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Describe Your Video</Text>
        <TextInput
          style={styles.textInput}
          placeholder="E.g., A person walking through a futuristic city at night..."
          placeholderTextColor="#999"
          multiline
          numberOfLines={4}
          value={prompt}
          onChangeText={setPrompt}
        />

        <Text style={styles.sectionTitle}>Choose Style</Text>
        <View style={styles.styleGrid}>
          {videoStyles.map((style) => (
            <TouchableOpacity
              key={style.id}
              style={[
                styles.styleCard,
                selectedStyle === style.id && styles.styleCardSelected,
              ]}
              onPress={() => setSelectedStyle(style.id)}
            >
              <Ionicons
                name={style.icon}
                size={32}
                color={selectedStyle === style.id ? '#667eea' : '#666'}
              />
              <Text
                style={[
                  styles.styleName,
                  selectedStyle === style.id && styles.styleNameSelected,
                ]}
              >
                {style.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Duration (seconds)</Text>
        <View style={styles.durationContainer}>
          {[3, 5, 10, 15].map((sec) => (
            <TouchableOpacity
              key={sec}
              style={[
                styles.durationButton,
                duration === sec && styles.durationButtonSelected,
              ]}
              onPress={() => setDuration(sec)}
            >
              <Text
                style={[
                  styles.durationText,
                  duration === sec && styles.durationTextSelected,
                ]}
              >
                {sec}s
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.generateButton}
          onPress={handleGenerate}
        >
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="play-circle" size={24} color="#fff" />
            <Text style={styles.buttonText}>Generate Video</Text>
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
  textInput: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    color: '#fff',
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#667eea',
  },
  styleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  styleCard: {
    width: (width - 60) / 3,
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  styleCardSelected: {
    borderColor: '#667eea',
    backgroundColor: '#1e2a4a',
  },
  styleName: {
    color: '#999',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
  styleNameSelected: {
    color: '#667eea',
    fontWeight: 'bold',
  },
  durationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  durationButton: {
    flex: 1,
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  durationButtonSelected: {
    borderColor: '#667eea',
    backgroundColor: '#1e2a4a',
  },
  durationText: {
    color: '#999',
    fontSize: 16,
    fontWeight: 'bold',
  },
  durationTextSelected: {
    color: '#667eea',
  },
  generateButton: {
    marginTop: 32,
    marginBottom: 40,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#667eea',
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
