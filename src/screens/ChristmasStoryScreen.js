import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const storyTypes = [
  { id: 1, name: 'Adventure', icon: 'rocket', emoji: '🚀' },
  { id: 2, name: 'Comedy', icon: 'happy', emoji: '😂' },
  { id: 3, name: 'Magic', icon: 'sparkles', emoji: '✨' },
  { id: 4, name: 'Family', icon: 'heart', emoji: '❤️' },
  { id: 5, name: 'Mystery', icon: 'search', emoji: '🔍' },
  { id: 6, name: 'Classic', icon: 'book', emoji: '📖' },
];

const narrators = [
  { id: 1, name: 'Santa', voice: 'Warm & Jolly' },
  { id: 2, name: 'Mrs. Claus', voice: 'Sweet & Kind' },
  { id: 3, name: 'Elf', voice: 'Cheerful & Fun' },
  { id: 4, name: 'Child', voice: 'Innocent & Excited' },
];

export default function ChristmasStoryScreen() {
  const [storyPrompt, setStoryPrompt] = useState('');
  const [characterName, setCharacterName] = useState('');
  const [selectedType, setSelectedType] = useState(null);
  const [selectedNarrator, setSelectedNarrator] = useState(null);
  const [duration, setDuration] = useState(30);

  const handleGenerate = () => {
    console.log('Creating story:', {
      storyPrompt,
      characterName,
      selectedType,
      selectedNarrator,
      duration,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#ff0844', '#ffb199']}
        style={styles.header}
      >
        <Text style={styles.headerIcon}>📖</Text>
        <Text style={styles.headerTitle}>Christmas Story Creator</Text>
        <Text style={styles.headerSubtitle}>
          Generate magical Christmas story videos with AI
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Story Idea</Text>
        <TextInput
          style={styles.textInput}
          placeholder="E.g., A young elf who loses Santa's magical bell on Christmas Eve..."
          placeholderTextColor="#999"
          multiline
          numberOfLines={4}
          value={storyPrompt}
          onChangeText={setStoryPrompt}
        />

        <Text style={styles.sectionTitle}>Main Character Name (Optional)</Text>
        <TextInput
          style={styles.textInput}
          placeholder="E.g., Tommy, Sarah, or leave blank for AI to decide"
          placeholderTextColor="#999"
          value={characterName}
          onChangeText={setCharacterName}
        />

        <Text style={styles.sectionTitle}>Story Type</Text>
        <View style={styles.typeGrid}>
          {storyTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.typeCard,
                selectedType === type.id && styles.typeCardSelected,
              ]}
              onPress={() => setSelectedType(type.id)}
            >
              <Text style={styles.typeEmoji}>{type.emoji}</Text>
              <Text
                style={[
                  styles.typeName,
                  selectedType === type.id && styles.typeNameSelected,
                ]}
              >
                {type.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Narrator Voice</Text>
        <View style={styles.narratorGrid}>
          {narrators.map((narrator) => (
            <TouchableOpacity
              key={narrator.id}
              style={[
                styles.narratorCard,
                selectedNarrator === narrator.id && styles.narratorCardSelected,
              ]}
              onPress={() => setSelectedNarrator(narrator.id)}
            >
              <Text
                style={[
                  styles.narratorName,
                  selectedNarrator === narrator.id && styles.narratorNameSelected,
                ]}
              >
                {narrator.name}
              </Text>
              <Text style={styles.narratorVoice}>{narrator.voice}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Video Duration</Text>
        <View style={styles.durationContainer}>
          {[15, 30, 60, 90].map((sec) => (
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
            colors={['#ff0844', '#ffb199']}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="play-circle" size={24} color="#fff" />
            <Text style={styles.buttonText}>Create Story Video</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.magicBox}>
          <Ionicons name="sparkles" size={24} color="#ff0844" />
          <Text style={styles.magicText}>
            AI will create a complete animated story with narration, music, and visuals!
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
  textInput: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    color: '#fff',
    fontSize: 16,
    minHeight: 60,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#ff0844',
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  typeCard: {
    width: '31%',
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  typeCardSelected: {
    borderColor: '#ff0844',
    backgroundColor: '#1e2a4a',
  },
  typeEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  typeName: {
    color: '#999',
    fontSize: 12,
  },
  typeNameSelected: {
    color: '#ff0844',
    fontWeight: 'bold',
  },
  narratorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  narratorCard: {
    width: '48%',
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  narratorCardSelected: {
    borderColor: '#ff0844',
    backgroundColor: '#1e2a4a',
  },
  narratorName: {
    color: '#999',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  narratorNameSelected: {
    color: '#ff0844',
  },
  narratorVoice: {
    color: '#666',
    fontSize: 12,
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
    borderColor: '#ff0844',
    backgroundColor: '#1e2a4a',
  },
  durationText: {
    color: '#999',
    fontSize: 16,
    fontWeight: 'bold',
  },
  durationTextSelected: {
    color: '#ff0844',
  },
  generateButton: {
    marginTop: 32,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#ff0844',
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
  magicBox: {
    flexDirection: 'row',
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#ff0844',
  },
  magicText: {
    color: '#ff0844',
    fontSize: 13,
    marginLeft: 12,
    flex: 1,
    fontWeight: 'bold',
  },
});
