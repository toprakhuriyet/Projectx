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

const artStyles = [
  { id: 1, name: 'Realistic', icon: 'camera' },
  { id: 2, name: 'Cartoon', icon: 'color-palette' },
  { id: 3, name: 'Anime', icon: 'flower' },
  { id: 4, name: 'Oil Painting', icon: 'brush' },
  { id: 5, name: 'Cyberpunk', icon: 'hardware-chip' },
  { id: 6, name: 'Fantasy', icon: 'sparkles' },
];

const aspectRatios = [
  { id: 1, label: 'Square', value: '1:1', icon: 'square' },
  { id: 2, label: 'Portrait', value: '9:16', icon: 'phone-portrait' },
  { id: 3, label: 'Landscape', value: '16:9', icon: 'tablet-landscape' },
];

export default function ImageFromTextScreen() {
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [selectedRatio, setSelectedRatio] = useState(1);

  const handleGenerate = () => {
    console.log('Generating image:', { prompt, negativePrompt, selectedStyle, selectedRatio });
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#4facfe', '#00f2fe']}
        style={styles.header}
      >
        <Ionicons name="text" size={60} color="#fff" />
        <Text style={styles.headerTitle}>Image from Text</Text>
        <Text style={styles.headerSubtitle}>
          Generate stunning images from descriptions
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Describe Your Image</Text>
        <TextInput
          style={styles.textInput}
          placeholder="E.g., A lion wearing sunglasses and headphones sipping tea on a London balcony..."
          placeholderTextColor="#999"
          multiline
          numberOfLines={4}
          value={prompt}
          onChangeText={setPrompt}
        />

        <Text style={styles.sectionTitle}>Negative Prompt (Optional)</Text>
        <TextInput
          style={styles.textInput}
          placeholder="What to avoid in the image..."
          placeholderTextColor="#999"
          multiline
          numberOfLines={2}
          value={negativePrompt}
          onChangeText={setNegativePrompt}
        />

        <Text style={styles.sectionTitle}>Art Style</Text>
        <View style={styles.styleGrid}>
          {artStyles.map((style) => (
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
                color={selectedStyle === style.id ? '#4facfe' : '#666'}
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

        <Text style={styles.sectionTitle}>Aspect Ratio</Text>
        <View style={styles.ratioContainer}>
          {aspectRatios.map((ratio) => (
            <TouchableOpacity
              key={ratio.id}
              style={[
                styles.ratioButton,
                selectedRatio === ratio.id && styles.ratioButtonSelected,
              ]}
              onPress={() => setSelectedRatio(ratio.id)}
            >
              <Ionicons
                name={ratio.icon}
                size={24}
                color={selectedRatio === ratio.id ? '#4facfe' : '#999'}
              />
              <Text
                style={[
                  styles.ratioText,
                  selectedRatio === ratio.id && styles.ratioTextSelected,
                ]}
              >
                {ratio.label}
              </Text>
              <Text style={styles.ratioValue}>{ratio.value}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.generateButton}
          onPress={handleGenerate}
        >
          <LinearGradient
            colors={['#4facfe', '#00f2fe']}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="create" size={24} color="#fff" />
            <Text style={styles.buttonText}>Generate Image</Text>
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
    minHeight: 80,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#4facfe',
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
    borderColor: '#4facfe',
    backgroundColor: '#1e2a4a',
  },
  styleName: {
    color: '#999',
    fontSize: 11,
    marginTop: 8,
    textAlign: 'center',
  },
  styleNameSelected: {
    color: '#4facfe',
    fontWeight: 'bold',
  },
  ratioContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ratioButton: {
    flex: 1,
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  ratioButtonSelected: {
    borderColor: '#4facfe',
    backgroundColor: '#1e2a4a',
  },
  ratioText: {
    color: '#999',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
  },
  ratioTextSelected: {
    color: '#4facfe',
  },
  ratioValue: {
    color: '#666',
    fontSize: 11,
    marginTop: 4,
  },
  generateButton: {
    marginTop: 32,
    marginBottom: 40,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#4facfe',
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
